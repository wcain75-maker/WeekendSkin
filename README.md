# Skins Card

A web app for running a team golf skins game.

Live app: https://wcain75-maker.github.io/WeekendSkin/

## How the game works

- **Sign-up:** pick the field size (4 to 60 players, in steps of 4) and enter each player's ID as they sign up.
- **Handicap groups:** signed-up players are sorted by handicap and split evenly into A, B, C and D groups.
- **Teams of 4:** each team gets one random player from each group. If the count isn't a multiple of 4, some teams play with 3.
- **Points per hole, per player:** bogey 1, par 2, birdie 3, eagle 4, albatross 5. Double bogey or worse scores 0.
- **Team score:** the best 3 player scores on each hole count.
- **Draw:** a team with fewer than 4 players gets a "Draw" in each open spot. Its score on each hole is the average of the D players' scores, rounded to the nearest stroke. The Draw counts toward the team's best 3 but wins no skins, pins or money.
- **Skins:** individual. A hole's skin goes to the player with the outright most points on it within their skins group (see Payouts). Ties win nothing and nothing carries over.
- **Net points (optional):** turned on per round. Handicap strokes are taken off by stroke index.

## Payouts

Each player pays a $20 entry: $10 to the team game, $5 to skins and $5 to pins.

- **Team game:** pot = $10 x players. With 16 or fewer players the 1st-place team takes it all. With 20 or more it pays 50% / 30% / 20% to 1st, 2nd and 3rd. Each team splits its share evenly. Ties on points are broken by team points on hole 4, then hole 15, then the front 9, then the back 9; teams still tied split the places they cover.
- **Skins:** individual. With 16 or fewer players there is one skins game; with 20 or more there are two, A & B players and C & D players. A skin is the outright most points on a hole within the group; ties win nothing. Each group's pot ($5 x its players) is split evenly across the skins won in it.
- **Pins:** $5 per closest-to-the-pin, using the same groups as skins, so with 20 or more players each par 3 has an A & B pin and a C & D pin.

The Leaderboard & Payouts page shows money in, paid and left over for each game.

## Player dashboard

For each player: rounds played, best and worst 18-hole score, average score, birdies year-to-date, birdies per round, eagles, pins won, winnings, and average score on par 3s, par 4s and par 5s.

## Player accounts

Players can join from the **Join / Sign in** button with their email, a password and their player ID. The admin approves each request on the Roster page; once approved, the player gets a **My Stats** page with their own numbers. The full Player Dashboard stays visible to everyone. Only the admin can change data.

## Files

- `index.html` is the whole app: page, styles and code in one file.
- Players, rounds, scores and payouts are saved in a Supabase (Postgres) database, not in this repository.
- Anyone with the link can view. Only the admin account can sign players up, draw teams, enter scores and set payouts.
