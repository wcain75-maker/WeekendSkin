# Skins Card

A web app for running a team golf skins game.

Live app: https://wcain75-maker.github.io/WeekendSkin/

## How the game works

- **Sign-up:** pick the field size (4 to 60 players, in steps of 4) and enter each player's ID as they sign up.
- **Handicap groups:** signed-up players are sorted by handicap and split evenly into A, B, C and D groups.
- **Teams of 4:** each team gets one random player from each group. If the count isn't a multiple of 4, some teams play with 3.
- **Points per hole, per player:** bogey 1, par 2, birdie 3, eagle 4, albatross 5. Double bogey or worse scores 0.
- **Team score:** the best 3 player scores on each hole count.
- **Skins:** a hole's skin goes to the team with the outright best score on it. Ties win nothing and nothing carries over.
- **Net points (optional):** turned on per round. Handicap strokes are taken off by stroke index.

## Payouts

Set per-player amounts for 1st, 2nd and 3rd place, per skin and per closest-to-the-pin on each par 3. Tied teams split the payouts for the places they cover.

## Player dashboard

For each player: rounds played, best and worst 18-hole score, average score, birdies year-to-date, birdies per round, eagles, pins won, winnings, and average score on par 3s, par 4s and par 5s.

## Files

- `index.html` is the whole app: page, styles and code in one file.
- Players, rounds, scores and payouts are saved in a Supabase (Postgres) database, not in this repository.
- Anyone with the link can view. Only the admin account can sign players up, draw teams, enter scores and set payouts.
