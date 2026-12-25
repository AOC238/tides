# Dad's tides

High and low tides for every day of 2027 at 40 places around Ireland, with sunrise and sunset, a tide curve for each day a preferred spot that the app remembers, and a swim log with notes and photos. Swims stay on the phone: nothing is uploaded. The Forty Foot and Drumshanbo have gold stars.

Website: https://aoc238.github.io/tides/

These are predictions. Don't use them for navigation.

## Files

- `index.html` and `app.js`: the app
- `tides.json`: the tide times. Each tide is three characters: the time since the last one, then the height
- `sw.js`: keeps the app working with no signal
- `version.json`: tells an open app that there is a newer version. When you change anything, raise the number here, `VERSION` in `app.js` and `V` in `sw.js`

## Where the information comes from

- Tides in the Republic: [Marine Institute](https://erddap.marine.ie/erddap/tabledap/IMI_TidePrediction_HighLow.html), CC BY 4.0
- The Forty Foot: the average of Bray and Tom Clarke Bridge, from the same source
- Portrush and Bangor: worked out from [TICON-4](https://www.seanoe.org/data/00980/109129/) tide gauge analyses, through the [Neaps tide database](https://github.com/openwatersio/tide-database). Not official. Portrush is CC BY 4.0. Bangor is CC BY-NC 4.0, so this app is for non-commercial use
- Sea temperature: [Open-Meteo](https://open-meteo.com/), CC BY 4.0, free for non-commercial use
- Coastline: Natural Earth
- Lough Allen and Acres Lake: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL
