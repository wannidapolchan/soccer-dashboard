# ⚽ Premier League Analytics Dashboard

A full-stack soccer analytics web app built as a personal project to practice React, Python, and data science concepts.

Built by **Wannida P.**

---

## What It Does

- **Live Standings** — real-time Premier League table with team crests, updated from the football-data.org API
- **Team Pages** — click any team to see their upcoming fixtures, recent results, and team info.
- **Match Prediction** — uses Poisson Distribution to predict win/draw/loss probability for upcoming fixtures based on each team's attacking strength, defensive strength, and home advantage

---

## Tech Stack

**Frontend**
- React
- CSS (Flexbox, CSS Variables, Google Fonts)
- Recharts (data visualization)
- React Router

**Backend**
- Python
- FastAPI
- Pandas
- SciPy (Poisson Distribution)

**Data**
- football-data.org API

---

## How the Prediction Works

The match prediction is based on **Poisson Distribution**, a real statistical method used in sports analytics.

1. Calculate each team's **attacking strength** and **defensive strength** relative to the league average
2. Use those to calculate **goal expectancy** for each team in a specific matchup
3. Run Poisson Distribution across all possible scorelines (0-0 to 10-10)
4. Add up the probabilities → home win %, draw %, away win %

---

## How to Run Locally

**Frontend**
```bash
cd soccer-dashboard
npm install
npm start
```

**Backend**
```bash
cd backend
pip install fastapi uvicorn requests pandas scipy
FOOTBALL_DATA_API_KEY=your_key uvicorn main:app --reload --port 8000
```

You'll need a free API key from [football-data.org](https://www.football-data.org/client/register)

Create a `.env` file in the root:
```
REACT_APP_FOOTBALL_API_KEY=your_key_here
```

---

## What I Learned

- Connecting a React frontend to a REST API and handling async data fetching
- Managing CORS between a React app and a Python backend
- Using Pandas to process and analyze match data
- Implementing Poisson Distribution for sports prediction

---

## Future Plans

- Add player stats and top scorers page
- Improve prediction model with more features (injuries, head-to-head, xG)
- Support more leagues (La Liga, Champions League)
- Add data visualizations with charts

---

*This is a learning project — always a work in progress!*
