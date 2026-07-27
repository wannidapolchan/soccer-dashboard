from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests
import pandas as pd
import os

app = FastAPI()

#allow React frontend to access the FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend URL
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = os.environ.get("FOOTBALL_DATA_API_KEY")  # Get the API key from environment variable
BASE_URL = "https://api.football-data.org/v4"
HEADERS = {"X-Auth-Token": API_KEY}

'''
Function to get the data of the latest 5 matches 
and calculate the average goals scored and conceded by a team in those matches.
How many points the team has earned in those matches (3 for a win, 1 for a draw, 0 for a loss).
'''

def get_team_stats(team_id: int, matches: list):
    
    #only get the matches that are finished and involve the team
    team_matches = [
        match for match in matches
        if match["status"] == "FINISHED" 
        and (match["homeTeam"]["id"] == team_id or match["awayTeam"]["id"] == team_id)
    ]
    
    #Only get the latest 5 matches
    last_5_matches = team_matches[-5:]
    
    #Get the match data into a pandas DataFrame for easier manipulation
    rows = []
    for match in last_5_matches:
        home_id = match["homeTeam"]["id"]
        home_goals = match["score"]["fullTime"]["home"]
        away_id = match["awayTeam"]["id"]
        away_goals = match["score"]["fullTime"]["away"]
        
        #check if the team is home or away and get the goals scored and conceded accordingly
        if home_id == team_id:
            scored = home_goals
            conceded = away_goals
            if scored > conceded:
                points = 3
            elif scored == conceded:
                points = 1
            else:
                points = 0
        else:
            scored = away_goals
            conceded = home_goals
            if scored > conceded:
                points = 3
            elif scored == conceded:
                points = 1
            else:
                points = 0
            
        rows.append({
            "match_id": match["id"],
            "scored": scored,
            "conceded": conceded,
            "points": points
        })  
        
    if not rows:
        return {
            "average_goals_scored": 0,
            "average_goals_conceded": 0,
            "total_points": 0
        }
    #Create a DataFrame from the rows
    df = pd.DataFrame(rows)
    
    #Calculate the average goals scored and conceded, and total points
    average_goals_scored = df["scored"].mean()
    average_goals_conceded = df["conceded"].mean()
    total_points = df["points"].sum()
    
    return {
        "average_goals_scored": average_goals_scored,
        "average_goals_conceded": average_goals_conceded,
        "total_points": total_points
    }


