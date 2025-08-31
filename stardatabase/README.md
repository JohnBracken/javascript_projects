# Load Stars Data Into A Webpage Using Data from A Database

In this project, I converted the stars JSON file from the previous project
into a CSV file and then loaded the CSV file into a table in a Microsoft
SQL Server database that I hosted locally.  I then used Django to pull a
sample of the stars table onto a locally hosted webpage and display
a portion of the table.  I wanted to get a better appreciation
for how data can be loaded from a database onto a webpage.  A little
bit of Django templating was used to generate a view from the database that
could be displayed on the webpage.