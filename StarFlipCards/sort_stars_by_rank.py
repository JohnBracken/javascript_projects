# Sort the stars in the JSON file by their rank first before using the JSON file.

import pandas as pd
stars = pd.read_json("./stars_sorted.json", orient="records")
stars = stars.sort_values(by="RANK")
print(stars.head(20))
stars.to_json("./stars_sorted_rank.json", orient="records", indent=4)
