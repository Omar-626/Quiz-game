const footballQuestions = [
// easy
[
  {
    question: "How many players are on a soccer team during a match?",
    choices: ["10", "11", "12", "9"],
    right_answer: "11"
  },
  {
    question: "Which country won the 2018 FIFA World Cup?",
    choices: ["Germany", "Brazil", "France", "Argentina"],
    right_answer: "France"
  },
  {
    question: "What is the duration of a standard soccer match?",
    choices: ["80 minutes", "90 minutes", "100 minutes", "120 minutes"],
    right_answer: "90 minutes"
  },
  {
    question: "Which club is known as 'The Red Devils'?",
    choices: ["Liverpool", "Manchester United", "Arsenal", "Chelsea"],
    right_answer: "Manchester United"
  },
  {
    question: "What color card indicates a sending off in soccer?",
    choices: ["Yellow", "Red", "Blue", "Green"],
    right_answer: "Red"
  },
  {
    question: "Which country is Cristiano Ronaldo from?",
    choices: ["Brazil", "Argentina", "Portugal", "Spain"],
    right_answer: "Portugal"
  },
  {
    question: "Which country is Lionel Messi from?",
    choices: ["Brazil", "Argentina", "Portugal", "Spain"],
    right_answer: "Argentina"
  },
  {
    question: "What is the name of the world's most famous soccer tournament?",
    choices: ["UEFA Champions League", "FIFA World Cup", "Premier League", "Copa America"],
    right_answer: "FIFA World Cup"
  },
  {
    question: "Which country has won the most World Cups?",
    choices: ["Germany", "Italy", "Brazil", "Argentina"],
    right_answer: "Brazil"
  },
  {
    question: "What is the maximum number of substitutions allowed in most professional matches?",
    choices: ["3", "5", "7", "Unlimited"],
    right_answer: "3"
  },
  {
    question: "Which player is known as 'CR7'?",
    choices: ["Cristiano Ronaldo", "Carlo Riva", "Christian Romero", "Carlos Ruiz"],
    right_answer: "Cristiano Ronaldo"
  },
  {
    question: "What is the rectangular area in front of the goal called?",
    choices: ["Penalty Box", "Goal Area", "Six-Yard Box", "All of the above"],
    right_answer: "All of the above"
  },
  {
    question: "Which country hosted the 2014 FIFA World Cup?",
    choices: ["Russia", "Brazil", "South Africa", "Germany"],
    right_answer: "Brazil"
  },
  {
    question: "What is the name of the trophy awarded to World Cup winners?",
    choices: ["Jules Rimet Trophy", "World Cup Trophy", "FIFA Trophy", "Golden Cup"],
    right_answer: "World Cup Trophy"
  },
  {
    question: "Which color card gives a player a warning?",
    choices: ["Yellow", "Red", "Blue", "White"],
    right_answer: "Yellow"
  },
  {
    question: "How many points does a team get for a win?",
    choices: ["1", "2", "3", "4"],
    right_answer: "3"
  },
  {
    question: "What is the nickname of the Brazilian national team?",
    choices: ["The Samba Boys", "Seleção", "Canarinho", "All of the above"],
    right_answer: "All of the above"
  },
  {
    question: "Which country won the 2010 FIFA World Cup?",
    choices: ["Netherlands", "Spain", "Germany", "Italy"],
    right_answer: "Spain"
  },
  {
    question: "What is the diameter of a soccer ball in inches?",
    choices: ["25-26", "27-28", "29-30", "31-32"],
    right_answer: "27-28"
  },
  {
    question: "Which player has won the most Ballon d'Or awards?",
    choices: ["Cristiano Ronaldo", "Lionel Messi", "Michel Platini", "Johan Cruyff"],
    right_answer: "Lionel Messi"
  },
  {
    question: "What is the name of the English top football league?",
    choices: ["La Liga", "Premier League", "Serie A", "Bundesliga"],
    right_answer: "Premier League"
  },
  {
    question: "Which country won the 2006 FIFA World Cup?",
    choices: ["France", "Italy", "Germany", "Brazil"],
    right_answer: "Italy"
  },
  {
    question: "What is a 'hat-trick' in soccer?",
    choices: ["Scoring 2 goals", "Scoring 3 goals", "Scoring 4 goals", "Saving 3 penalties"],
    right_answer: "Scoring 3 goals"
  },
  {
    question: "Which country is known for inventing modern soccer?",
    choices: ["Brazil", "Italy", "England", "Germany"],
    right_answer: "England"
  },
  {
    question: "What is the name of the governing body of world soccer?",
    choices: ["IOC", "FIFA", "UEFA", "CONMEBOL"],
    right_answer: "FIFA"
  },
  {
    question: "Which player is famous for the 'Cruyff Turn'?",
    choices: ["Johan Cruyff", "Marco van Basten", "Ruud Gullit", "Frank Rijkaard"],
    right_answer: "Johan Cruyff"
  },
  {
    question: "How many times has Egypt won the Africa Cup of Nations?",
    choices: ["5", "6", "7", "8"],
    right_answer: "7"
  },
  {
    question: "Which country hosted the 2022 FIFA World Cup?",
    choices: ["USA", "Qatar", "Australia", "Japan"],
    right_answer: "Qatar"
  },
  {
    question: "What is the nickname of the French national team?",
    choices: ["The Blues", "Les Bleus", "The Tricolore", "All of the above"],
    right_answer: "All of the above"
  },
  {
    question: "Which club plays at the Santiago Bernabéu Stadium?",
    choices: ["Barcelona", "Real Madrid", "Atletico Madrid", "Sevilla"],
    right_answer: "Real Madrid"
  },
  {
    question: "What is 'offside' in soccer?",
    choices: ["A foul", "A position", "A type of pass", "A type of shot"],
    right_answer: "A position"
  },
  {
    question: "Which country won the 1998 FIFA World Cup?",
    choices: ["Brazil", "France", "Italy", "Germany"],
    right_answer: "France"
  },
  {
    question: "What is the name of the European club championship?",
    choices: ["Europa League", "Champions League", "Conference League", "All of the above"],
    right_answer: "All of the above"
  },
  {
    question: "Which player is known for the 'Phantom Goal' in 1966?",
    choices: ["Geoff Hurst", "Bobby Charlton", "Gordon Banks", "George Best"],
    right_answer: "Geoff Hurst"
  },
  {
    question: "How many World Cups has Germany won?",
    choices: ["3", "4", "5", "6"],
    right_answer: "4"
  },
  {
    question: "What is the name of the African club championship?",
    choices: ["CAF Champions League", "Africa Cup", "African Super Cup", "CAF Cup"],
    right_answer: "CAF Champions League"
  },
  {
    question: "Which country has the most World Cup appearances?",
    choices: ["Brazil", "Germany", "Italy", "Argentina"],
    right_answer: "Brazil"
  },
  {
    question: "What is a 'clean sheet'?",
    choices: ["New uniform", "No goals conceded", "Perfect pass", "New ball"],
    right_answer: "No goals conceded"
  },
  {
    question: "Which country won the first World Cup in 1930?",
    choices: ["Brazil", "Uruguay", "Argentina", "Italy"],
    right_answer: "Uruguay"
  },
  {
    question: "What is the nickname of Liverpool FC?",
    choices: ["The Reds", "The Blues", "The Citizens", "The Gunners"],
    right_answer: "The Reds"
  },
  {
    question: "Which country has the largest soccer stadium?",
    choices: ["Brazil", "North Korea", "Spain", "England"],
    right_answer: "North Korea"
  },
  {
    question: "What is a 'derby' match?",
    choices: ["Final match", "Local rivalry", "International match", "Friendly match"],
    right_answer: "Local rivalry"
  },
  {
    question: "Which player scored the 'Hand of God' goal?",
    choices: ["Lionel Messi", "Diego Maradona", "Pele", "Zinedine Zidane"],
    right_answer: "Diego Maradona"
  },
  {
    question: "How many teams participate in the World Cup group stage?",
    choices: ["16", "24", "32", "48"],
    right_answer: "32"
  },
  {
    question: "What is the name of the Spanish top league?",
    choices: ["La Liga", "Serie A", "Premier League", "Ligue 1"],
    right_answer: "La Liga"
  },
  {
    question: "Which country won the 2002 FIFA World Cup?",
    choices: ["Germany", "Brazil", "Turkey", "South Korea"],
    right_answer: "Brazil"
  },
  {
    question: "What is a 'penalty kick'?",
    choices: ["Free kick", "Direct kick from penalty spot", "Corner kick", "Throw in"],
    right_answer: "Direct kick from penalty spot"
  },
  {
    question: "Which club is known as 'The Gunners'?",
    choices: ["Chelsea", "Arsenal", "Tottenham", "West Ham"],
    right_answer: "Arsenal"
  },
  {
    question: "What is 'stoppage time'?",
    choices: ["Time added for injuries", "Time between halves", "Time for penalties", "Time for substitutions"],
    right_answer: "Time added for injuries"
  },
  {
    question: "Which country has the most Ballon d'Or winners?",
    choices: ["Brazil", "Germany", "Netherlands", "Argentina"],
    right_answer: "Germany"
  },
  {
    question: "What is the name of the award for best World Cup player?",
    choices: ["Golden Ball", "Golden Boot", "Golden Glove", "Best Player"],
    right_answer: "Golden Ball"
  },
  {
    question: "Which country won the 1970 FIFA World Cup?",
    choices: ["Italy", "Brazil", "West Germany", "Uruguay"],
    right_answer: "Brazil"
  },
  {
    question: "What is a 'through ball'?",
    choices: ["A long pass", "A pass between defenders", "A high pass", "A backward pass"],
    right_answer: "A pass between defenders"
  },
  {
    question: "Which player is known as 'The Phenomenon'?",
    choices: ["Ronaldo Nazario", "Ronaldinho", "Cristiano Ronaldo", "Romario"],
    right_answer: "Ronaldo Nazario"
  },
  {
    question: "How many World Cups has Italy won?",
    choices: ["2", "3", "4", "5"],
    right_answer: "4"
  },
  {
    question: "What is the name of the award for top World Cup scorer?",
    choices: ["Golden Ball", "Golden Boot", "Silver Boot", "Top Scorer"],
    right_answer: "Golden Boot"
  },
  {
    question: "Which country hosted the 2006 FIFA World Cup?",
    choices: ["France", "Germany", "Italy", "Portugal"],
    right_answer: "Germany"
  },
  {
    question: "What is a 'corner kick'?",
    choices: ["Kick from corner flag", "Penalty kick", "Free kick", "Goal kick"],
    right_answer: "Kick from corner flag"
  },
  {
    question: "Which club is known as 'Barca'?",
    choices: ["Real Madrid", "Barcelona", "Bayern Munich", "PSG"],
    right_answer: "Barcelona"
  },
  {
    question: "What is the minimum number of players needed to start a match?",
    choices: ["7", "8", "9", "11"],
    right_answer: "7"
  },
  {
    question: "Which country won the 2014 FIFA World Cup?",
    choices: ["Argentina", "Germany", "Netherlands", "Brazil"],
    right_answer: "Germany"
  },
  {
    question: "What is 'extra time'?",
    choices: ["Additional 30 minutes", "Time for substitutions", "Time for penalties", "Half time"],
    right_answer: "Additional 30 minutes"
  },
  {
    question: "Which player scored the fastest World Cup goal?",
    choices: ["Hakan Sukur", "Clint Dempsey", "Bryan Robson", "Paolo Rossi"],
    right_answer: "Hakan Sukur"
  },
  {
    question: "How many World Cups has Argentina won?",
    choices: ["1", "2", "3", "4"],
    right_answer: "3"
  },
  {
    question: "What is a 'free kick'?",
    choices: ["Unopposed kick", "Penalty kick", "Goal kick", "Corner kick"],
    right_answer: "Unopposed kick"
  },
  {
    question: "Which country won the 1966 FIFA World Cup?",
    choices: ["West Germany", "England", "Portugal", "Brazil"],
    right_answer: "England"
  },
  {
    question: "What is the nickname of the German national team?",
    choices: ["The Mannschaft", "Die Nationalelf", "German Machine", "Both A and B"],
    right_answer: "Both A and B"
  },
  {
    question: "Which club plays at Old Trafford?",
    choices: ["Manchester City", "Manchester United", "Liverpool", "Chelsea"],
    right_answer: "Manchester United"
  },
  {
    question: "What is a 'goal kick'?",
    choices: ["Kick from goal area", "Penalty kick", "Free kick", "Corner kick"],
    right_answer: "Kick from goal area"
  },
  {
    question: "Which country won the 1958 FIFA World Cup?",
    choices: ["Sweden", "Brazil", "France", "West Germany"],
    right_answer: "Brazil"
  },
  {
    question: "What is the name of the Italian top league?",
    choices: ["La Liga", "Premier League", "Serie A", "Bundesliga"],
    right_answer: "Serie A"
  },
  {
    question: "Which player is known as 'King'?",
    choices: ["Pele", "Eric Cantona", "Kenny Dalglish", "All of the above"],
    right_answer: "All of the above"
  },
  {
    question: "How many World Cups has France won?",
    choices: ["1", "2", "3", "4"],
    right_answer: "2"
  },
  {
    question: "What is a 'throw-in'?",
    choices: ["Throwing ball from touchline", "Goal kick", "Penalty", "Free kick"],
    right_answer: "Throwing ball from touchline"
  },
  {
    question: "Which country hosted the 2010 FIFA World Cup?",
    choices: ["Egypt", "South Africa", "Nigeria", "Ghana"],
    right_answer: "South Africa"
  },
  {
    question: "What is the nickname of the Dutch national team?",
    choices: ["The Orange", "Clockwork Orange", "Oranje", "All of the above"],
    right_answer: "All of the above"
  },
  {
    question: "Which club is known as 'The Blues'?",
    choices: ["Manchester United", "Liverpool", "Chelsea", "Arsenal"],
    right_answer: "Chelsea"
  },
  {
    question: "What is a 'direct free kick'?",
    choices: ["Can score directly", "Must pass first", "Indirect shot", "Penalty kick"],
    right_answer: "Can score directly"
  },
  {
    question: "Which country won the 1994 FIFA World Cup?",
    choices: ["Italy", "Brazil", "Germany", "Argentina"],
    right_answer: "Brazil"
  },
  {
    question: "What is the name of the German top league?",
    choices: ["La Liga", "Premier League", "Serie A", "Bundesliga"],
    right_answer: "Bundesliga"
  },
  {
    question: "Which player is known as 'Zizou'?",
    choices: ["Zinedine Zidane", "Zico", "Zlatan Ibrahimovic", "Zebina"],
    right_answer: "Zinedine Zidane"
  },
  {
    question: "How many World Cups has Spain won?",
    choices: ["0", "1", "2", "3"],
    right_answer: "1"
  },
  {
    question: "What is an 'indirect free kick'?",
    choices: ["Cannot score directly", "Must pass first", "Both A and B", "None of the above"],
    right_answer: "Both A and B"
  },
  {
    question: "Which country won the 1974 FIFA World Cup?",
    choices: ["Netherlands", "West Germany", "Poland", "Brazil"],
    right_answer: "West Germany"
  },
  {
    question: "What is the nickname of the Argentine national team?",
    choices: ["Albiceleste", "The White and Sky Blue", "Both A and B", "None of the above"],
    right_answer: "Both A and B"
  },
  {
    question: "Which club plays at the Camp Nou?",
    choices: ["Real Madrid", "Barcelona", "Atletico Madrid", "Valencia"],
    right_answer: "Barcelona"
  },
  {
    question: "What is a 'backheel'?",
    choices: ["Kicking with heel", "Header", "Sliding tackle", "Goalkeeper save"],
    right_answer: "Kicking with heel"
  },
  {
    question: "Which country won the 1934 FIFA World Cup?",
    choices: ["Italy", "Czechoslovakia", "Germany", "Austria"],
    right_answer: "Italy"
  },
  {
    question: "What is the name of the French top league?",
    choices: ["Ligue 1", "Premier League", "Serie A", "La Liga"],
    right_answer: "Ligue 1"
  },
  {
    question: "Which player is known as 'The Divine Ponytail'?",
    choices: ["Roberto Baggio", "Paolo Maldini", "Alessandro Del Piero", "Francesco Totti"],
    right_answer: "Roberto Baggio"
  },
  {
    question: "How many World Cups has England won?",
    choices: ["0", "1", "2", "3"],
    right_answer: "1"
  },
  {
    question: "What is a 'bicycle kick'?",
    choices: ["Overhead kick", "Backheel", "Volley", "Header"],
    right_answer: "Overhead kick"
  },
  {
    question: "Which country won the 1990 FIFA World Cup?",
    choices: ["Argentina", "West Germany", "Italy", "England"],
    right_answer: "West Germany"
  },
  {
    question: "What is the nickname of the Portuguese national team?",
    choices: ["The Navigators", "The Selected", "The Masters", "All of the above"],
    right_answer: "All of the above"
  },
  {
    question: "Which club is known as 'The Old Lady'?",
    choices: ["AC Milan", "Inter Milan", "Juventus", "Roma"],
    right_answer: "Juventus"
  },
  {
    question: "What is a 'volley'?",
    choices: ["Kicking ball in air", "Header", "Penalty", "Free kick"],
    right_answer: "Kicking ball in air"
  },
  {
    question: "Which country won the 1938 FIFA World Cup?",
    choices: ["Italy", "Hungary", "Brazil", "Sweden"],
    right_answer: "Italy"
  },
  {
    question: "What is the name of the South American championship?",
    choices: ["Copa America", "Copa Libertadores", "Copa Sudamericana", "Copa do Brasil"],
    right_answer: "Copa America"
  },
  {
    question: "Which player is known as 'Il Fenomeno'?",
    choices: ["Ronaldo Nazario", "Ronaldinho", "Cristiano Ronaldo", "Romario"],
    right_answer: "Ronaldo Nazario"
  },
  {
    question: "How many World Cups has Uruguay won?",
    choices: ["1", "2", "3", "4"],
    right_answer: "2"
  },
  {
    question: "What is a 'tackle'?",
    choices: ["Taking ball from opponent", "Foul", "Shot on goal", "Pass"],
    right_answer: "Taking ball from opponent"
  },
  {
    question: "Which country won the 1954 FIFA World Cup?",
    choices: ["Hungary", "West Germany", "Brazil", "Uruguay"],
    right_answer: "West Germany"
  },
  {
    question: "What is the nickname of the Egyptian national team?",
    choices: ["The Pharaohs", "The Eagles", "The Nile Crocodiles", "The Pyramids"],
    right_answer: "The Pharaohs"
  },
  {
    question: "Which club is known as 'The Lions'?",
    choices: ["Chelsea", "Arsenal", "Millwall", "Aston Villa"],
    right_answer: "Millwall"
  }
],

// medium

[
  {
    question: "Who scored the winning goal for Italy in the 2006 World Cup final penalty shootout?",
    choices: ["Andrea Pirlo", "Fabio Cannavaro", "Marco Materazzi", "Francesco Totti"],
    right_answer: "Marco Materazzi"
  },
  {
    question: "Which club won the first ever UEFA Champions League in 1992-93?",
    choices: ["AC Milan", "Barcelona", "Marseille", "Juventus"],
    right_answer: "Marseille"
  },
  {
    question: "Who was the top scorer in the 2014 FIFA World Cup?",
    choices: ["Thomas Muller", "Lionel Messi", "James Rodriguez", "Neymar"],
    right_answer: "James Rodriguez"
  },
  {
    question: "Which country has hosted the World Cup the most times?",
    choices: ["Brazil", "Italy", "Mexico", "United States"],
    right_answer: "Mexico"
  },
  {
    question: "Who is the only player to have won the World Cup as both captain and manager?",
    choices: ["Franz Beckenbauer", "Mário Zagallo", "Didier Deschamps", "Diego Maradona"],
    right_answer: "Mário Zagallo"
  },
  {
    question: "Which player has made the most appearances in the Premier League?",
    choices: ["Ryan Giggs", "Gareth Barry", "Frank Lampard", "James Milner"],
    right_answer: "Gareth Barry"
  },
  {
    question: "Which country did Zinedine Zidane represent internationally?",
    choices: ["Algeria", "France", "Italy", "Spain"],
    right_answer: "France"
  },
  {
    question: "Who scored the 'Goal of the Century' in the 1986 World Cup?",
    choices: ["Gary Lineker", "Diego Maradona", "Lothar Matthäus", "Karl-Heinz Rummenigge"],
    right_answer: "Diego Maradona"
  },
  {
    question: "Which club has won the most UEFA Champions League titles?",
    choices: ["Barcelona", "AC Milan", "Real Madrid", "Bayern Munich"],
    right_answer: "Real Madrid"
  },
  {
    question: "Who was the first African player to win the Ballon d'Or?",
    choices: ["George Weah", "Roger Milla", "Samuel Eto'o", "Didier Drogba"],
    right_answer: "George Weah"
  },
  {
    question: "Which country won the Africa Cup of Nations in 2019?",
    choices: ["Egypt", "Senegal", "Algeria", "Nigeria"],
    right_answer: "Algeria"
  },
  {
    question: "Who holds the record for most goals in a single Premier League season?",
    choices: ["Alan Shearer", "Mohamed Salah", "Andy Cole", "Erling Haaland"],
    right_answer: "Erling Haaland"
  },
  {
    question: "Which player famously headbutted Marco Materazzi in the 2006 World Cup final?",
    choices: ["Zinedine Zidane", "Thierry Henry", "Patrick Vieira", "Claude Makélélé"],
    right_answer: "Zinedine Zidane"
  },
  {
    question: "Which country has never won the Copa America?",
    choices: ["Chile", "Colombia", "Mexico", "Uruguay"],
    right_answer: "Mexico"
  },
  {
    question: "Who is Arsenal's all-time leading scorer?",
    choices: ["Thierry Henry", "Ian Wright", "Robin van Persie", "Dennis Bergkamp"],
    right_answer: "Thierry Henry"
  },
  {
    question: "Which team did Liverpool beat in the famous 'Istanbul' Champions League final?",
    choices: ["AC Milan", "Juventus", "Barcelona", "Real Madrid"],
    right_answer: "AC Milan"
  },
  {
    question: "Who won the Golden Ball at the 2018 World Cup?",
    choices: ["Luka Modrić", "Cristiano Ronaldo", "Kylian Mbappé", "Eden Hazard"],
    right_answer: "Luka Modrić"
  },
  {
    question: "Which country has the most Copa America titles?",
    choices: ["Brazil", "Argentina", "Uruguay", "Chile"],
    right_answer: "Uruguay"
  },
  {
    question: "Who scored the fastest hat-trick in Premier League history?",
    choices: ["Sadio Mané", "Robbie Fowler", "Sergio Agüero", "Mohamed Salah"],
    right_answer: "Sadio Mané"
  },
  {
    question: "Which player has won the most Champions League titles?",
    choices: ["Cristiano Ronaldo", "Lionel Messi", "Paolo Maldini", "Francisco Gento"],
    right_answer: "Francisco Gento"
  },
  {
    question: "Which country won the first European Championship in 1960?",
    choices: ["Soviet Union", "Yugoslavia", "Spain", "West Germany"],
    right_answer: "Soviet Union"
  },
  {
    question: "Who is Chelsea's all-time leading scorer?",
    choices: ["Frank Lampard", "Didier Drogba", "Bobby Tambling", "Eden Hazard"],
    right_answer: "Frank Lampard"
  },
  {
    question: "Which African country was the first to reach a World Cup quarter-final?",
    choices: ["Cameroon", "Senegal", "Nigeria", "Ghana"],
    right_answer: "Cameroon"
  },
  {
    question: "Who won the first Ballon d'Or in 1956?",
    choices: ["Alfredo Di Stefano", "Stanley Matthews", "Raymond Kopa", "Ferenc Puskás"],
    right_answer: "Stanley Matthews"
  },
  {
    question: "Which club has won the most Serie A titles?",
    choices: ["AC Milan", "Inter Milan", "Roma", "Juventus"],
    right_answer: "Juventus"
  },
  {
    question: "Who was the captain of Brazil's 2002 World Cup winning team?",
    choices: ["Ronaldo", "Rivaldo", "Cafu", "Roberto Carlos"],
    right_answer: "Cafu"
  },
  {
    question: "Which country did Lev Yashin, the famous goalkeeper, represent?",
    choices: ["Ukraine", "Russia", "Soviet Union", "Belarus"],
    right_answer: "Soviet Union"
  },
  {
    question: "Who scored the last minute winning goal for Manchester United in the 1999 Champions League final?",
    choices: ["Ole Gunnar Solskjær", "Teddy Sheringham", "David Beckham", "Andy Cole"],
    right_answer: "Ole Gunnar Solskjær"
  },
  {
    question: "Which player has the most assists in Premier League history?",
    choices: ["Ryan Giggs", "Cesc Fàbregas", "Frank Lampard", "Wayne Rooney"],
    right_answer: "Ryan Giggs"
  },
  {
    question: "Which country won the 1992 European Championship?",
    choices: ["Germany", "Netherlands", "Denmark", "Sweden"],
    right_answer: "Denmark"
  },
  {
    question: "Who is the only player to score in two World Cup finals?",
    choices: ["Pelé", "Vavá", "Zinedine Zidane", "Ronaldo"],
    right_answer: "Vavá"
  },
  {
    question: "Which club has won the most Bundesliga titles?",
    choices: ["Borussia Dortmund", "Bayern Munich", "Hamburg", "Borussia Mönchengladbach"],
    right_answer: "Bayern Munich"
  },
  {
    question: "Who was the first goalkeeper to win the Ballon d'Or?",
    choices: ["Lev Yashin", "Dino Zoff", "Gordon Banks", "Sepp Maier"],
    right_answer: "Lev Yashin"
  },
  {
    question: "Which country did Just Fontaine score 13 goals for in the 1958 World Cup?",
    choices: ["France", "Belgium", "Switzerland", "Luxembourg"],
    right_answer: "France"
  },
  {
    question: "Who managed the 'Invincibles' Arsenal team that went unbeaten in 2003-04?",
    choices: ["Arsène Wenger", "Alex Ferguson", "José Mourinho", "Gerard Houllier"],
    right_answer: "Arsène Wenger"
  },
  {
    question: "Which player has the most caps for the Spanish national team?",
    choices: ["Iker Casillas", "Sergio Ramos", "Xavi", "Andrés Iniesta"],
    right_answer: "Sergio Ramos"
  },
  {
    question: "Who scored the 'Hand of God' goal?",
    choices: ["Lionel Messi", "Diego Maradona", "Gabriel Batistuta", "Claudio Caniggia"],
    right_answer: "Diego Maradona"
  },
  {
    question: "Which country has won the most Asian Cup titles?",
    choices: ["Japan", "South Korea", "Saudi Arabia", "Iran"],
    right_answer: "Japan"
  },
  {
    question: "Who is the youngest player to score in a World Cup?",
    choices: ["Pelé", "Michael Owen", "Kylian Mbappé", "Lionel Messi"],
    right_answer: "Pelé"
  },
  {
    question: "Which club did David Beckham play for before joining Real Madrid?",
    choices: ["Manchester United", "LA Galaxy", "AC Milan", "Paris Saint-Germain"],
    right_answer: "Manchester United"
  },
  {
    question: "Who won the Golden Boot at the 2006 World Cup?",
    choices: ["Miroslav Klose", "Ronaldo", "Thierry Henry", "Fernando Torres"],
    right_answer: "Miroslav Klose"
  },
  {
    question: "Which country did Ferenc Puskás play for internationally?",
    choices: ["Czechoslovakia", "Austria", "Soviet Union", "Hungary"],
    right_answer: "Hungary"
  },
  {
    question: "Who is the all-time leading scorer for the French national team?",
    choices: ["Thierry Henry", "Olivier Giroud", "Michel Platini", "Zinedine Zidane"],
    right_answer: "Olivier Giroud"
  },
  {
    question: "Which club has won the most FA Cup titles?",
    choices: ["Manchester United", "Arsenal", "Chelsea", "Liverpool"],
    right_answer: "Arsenal"
  },
  {
    question: "Who was the first player to win the Ballon d'Or while playing for Barcelona?",
    choices: ["Luis Suárez", "Johan Cruyff", "Lionel Messi", "Hristo Stoichkov"],
    right_answer: "Luis Suárez"
  },
  {
    question: "Which country won the 2004 European Championship?",
    choices: ["Portugal", "Greece", "Czech Republic", "Netherlands"],
    right_answer: "Greece"
  },
  {
    question: "Who is the only player to have won the World Cup with three different teams?",
    choices: ["Pelé", "Ronaldo", "No player has achieved this", "Cafu"],
    right_answer: "No player has achieved this"
  },
  {
    question: "Which club did Ronaldo Nazário play for when he won his first Ballon d'Or?",
    choices: ["Barcelona", "Inter Milan", "Real Madrid", "PSV Eindhoven"],
    right_answer: "Barcelona"
  },
  {
    question: "Who scored the winning goal for Germany in the 2014 World Cup final?",
    choices: ["Miroslav Klose", "Thomas Muller", "Mario Götze", "Bastian Schweinsteiger"],
    right_answer: "Mario Götze"
  },
  {
    question: "Which country has the most CONCACAF Gold Cup titles?",
    choices: ["United States", "Mexico", "Costa Rica", "Canada"],
    right_answer: "Mexico"
  },
  {
    question: "Who is the all-time leading scorer for the Italian national team?",
    choices: ["Roberto Baggio", "Luigi Riva", "Alessandro Del Piero", "Francesco Totti"],
    right_answer: "Luigi Riva"
  },
  {
    question: "Which club has won the most Ligue 1 titles?",
    choices: ["Paris Saint-Germain", "Marseille", "Saint-Étienne", "Lyon"],
    right_answer: "Paris Saint-Germain"
  },
  {
    question: "Who was the first player to score 100 Premier League goals?",
    choices: ["Alan Shearer", "Andy Cole", "Thierry Henry", "Wayne Rooney"],
    right_answer: "Alan Shearer"
  },
  {
    question: "Which country did Eusébio play for internationally?",
    choices: ["Brazil", "Angola", "Mozambique", "Portugal"],
    right_answer: "Portugal"
  },
  {
    question: "Who is the only English player to have won the Ballon d'Or?",
    choices: ["Bobby Charlton", "Kevin Keegan", "Michael Owen", "Stanley Matthews"],
    right_answer: "Michael Owen"
  },
  {
    question: "Which club did Johan Cruyff play for when he won his third Ballon d'Or?",
    choices: ["Ajax", "Barcelona", "Feyenoord", "None of the above"],
    right_answer: "Barcelona"
  },
  {
    question: "Who scored the first ever Premier League goal?",
    choices: ["Eric Cantona", "Alan Shearer", "Brian Deane", "Ryan Giggs"],
    right_answer: "Brian Deane"
  },
  {
    question: "Which country has never qualified for a World Cup?",
    choices: ["Iceland", "Albania", "Finland", "All have qualified"],
    right_answer: "Finland"
  },
  {
    question: "Who is the all-time leading scorer for the Dutch national team?",
    choices: ["Robin van Persie", "Patrick Kluivert", "Dennis Bergkamp", "Ruud van Nistelrooy"],
    right_answer: "Robin van Persie"
  },
  {
    question: "Which club has won the most European Cup/UEFA Champions League titles?",
    choices: ["AC Milan", "Bayern Munich", "Real Madrid", "Liverpool"],
    right_answer: "Real Madrid"
  },
  {
    question: "Who was the first African player to score in a World Cup?",
    choices: ["Roger Milla", "Rabah Madjer", "Lakhdar Belloumi", "Abdelmajid Dolmy"],
    right_answer: "Rabah Madjer"
  },
  {
    question: "Which country did George Best represent internationally?",
    choices: ["England", "Scotland", "Wales", "Northern Ireland"],
    right_answer: "Northern Ireland"
  },
  {
    question: "Who is the only player to have won the World Cup, Champions League, Ballon d'Or, and scored in a World Cup final?",
    choices: ["Zinedine Zidane", "Ronaldo", "Pelé", "All of the above"],
    right_answer: "Zinedine Zidane"
  },
  {
    question: "Which club did Andrés Iniesta leave to join Vissel Kobe?",
    choices: ["Barcelona", "Real Madrid", "Atletico Madrid", "Sevilla"],
    right_answer: "Barcelona"
  },
  {
    question: "Who scored the winning penalty for Portugal in the Euro 2016 final?",
    choices: ["Cristiano Ronaldo", "Nani", "Ricardo Quaresma", "Éder"],
    right_answer: "Éder"
  },
  {
    question: "Which country has the most Olympic gold medals in football?",
    choices: ["Brazil", "Argentina", "Hungary", "Great Britain"],
    right_answer: "Hungary"
  },
  {
    question: "Who is the all-time leading scorer for the German national team?",
    choices: ["Miroslav Klose", "Gerd Muller", "Thomas Muller", "Lukas Podolski"],
    right_answer: "Miroslav Klose"
  },
  {
    question: "Which club has won the most Copa Libertadores titles?",
    choices: ["Boca Juniors", "River Plate", "Independiente", "São Paulo"],
    right_answer: "Independiente"
  },
  {
    question: "Who was the first player to win the FIFA World Player of the Year award?",
    choices: ["Lothar Matthäus", "Marco van Basten", "Romário", "Roberto Baggio"],
    right_answer: "Lothar Matthäus"
  },
  {
    question: "Which country did Alfredo Di Stéfano play for internationally?",
    choices: ["Argentina", "Spain", "Both Argentina and Spain", "Italy"],
    right_answer: "Both Argentina and Spain"
  },
  {
    question: "Who is the only player to have scored in a World Cup final, European Cup final, and continental championship final?",
    choices: ["Pelé", "Diego Maradona", "Zinedine Zidane", "Lionel Messi"],
    right_answer: "Pelé"
  },
  {
    question: "Which club did Thierry Henry leave to join Barcelona?",
    choices: ["Arsenal", "Juventus", "Monaco", "New York Red Bulls"],
    right_answer: "Arsenal"
  },
  {
    question: "Who scored the first goal in a World Cup final?",
    choices: ["Lucien Laurent", "Pelé", "Garrincha", "Zinedine Zidane"],
    right_answer: "Lucien Laurent"
  },
  {
    question: "Which country has the most UEFA European Championship titles?",
    choices: ["Germany", "Spain", "France", "Italy"],
    right_answer: "Germany"
  },
  {
    question: "Who is the all-time leading scorer for the Portuguese national team?",
    choices: ["Eusébio", "Luís Figo", "Cristiano Ronaldo", "Pedro Pauleta"],
    right_answer: "Cristiano Ronaldo"
  },
  {
    question: "Which club has won the most Scottish Premier League titles?",
    choices: ["Celtic", "Rangers", "Aberdeen", "Hearts"],
    right_answer: "Rangers"
  },
  {
    question: "Who was the first player to score 50 Premier League goals?",
    choices: ["Alan Shearer", "Andy Cole", "Thierry Henry", "Wayne Rooney"],
    right_answer: "Alan Shearer"
  },
  {
    question: "Which country did Hristo Stoichkov play for internationally?",
    choices: ["Russia", "Bulgaria", "Yugoslavia", "Romania"],
    right_answer: "Bulgaria"
  },
  {
    question: "Who is the only player to have won the Champions League with three different clubs?",
    choices: ["Clarence Seedorf", "Cristiano Ronaldo", "Samuel Eto'o", "Xabi Alonso"],
    right_answer: "Clarence Seedorf"
  },
  {
    question: "Which club did Ronaldinho leave to join AC Milan?",
    choices: ["Barcelona", "Paris Saint-Germain", "Gremio", "Atletico Mineiro"],
    right_answer: "Barcelona"
  },
  {
    question: "Who scored the winning goal for Argentina in the 2022 World Cup final?",
    choices: ["Lionel Messi", "Ángel Di María", "Kylian Mbappé", "Gonzalo Higuaín"],
    right_answer: "Lionel Messi"
  },
  {
    question: "Which country has the most FIFA Club World Cup titles?",
    choices: ["Brazil", "Spain", "England", "Germany"],
    right_answer: "Spain"
  },
  {
    question: "Who is the all-time leading scorer for the Brazilian national team?",
    choices: ["Pelé", "Ronaldo", "Neymar", "Romário"],
    right_answer: "Neymar"
  },
  {
    question: "Which club has won the most Eredivisie titles?",
    choices: ["PSV Eindhoven", "Feyenoord", "Ajax", "AZ Alkmaar"],
    right_answer: "Ajax"
  },
  {
    question: "Who was the first player to win the European Golden Shoe?",
    choices: ["Eusébio", "Gerd Muller", "Johan Cruyff", "Lionel Messi"],
    right_answer: "Eusébio"
  },
  {
    question: "Which country did Gheorghe Hagi play for internationally?",
    choices: ["Romania", "Hungary", "Bulgaria", "Yugoslavia"],
    right_answer: "Romania"
  },
  {
    question: "Who is the only player to have won the World Cup and European Championship as captain?",
    choices: ["Franz Beckenbauer", "Iker Casillas", "Lothar Matthäus", "Diego Maradona"],
    right_answer: "Iker Casillas"
  },
  {
    question: "Which club did Zlatan Ibrahimović leave to join LA Galaxy?",
    choices: ["Manchester United", "Paris Saint-Germain", "AC Milan", "Barcelona"],
    right_answer: "Manchester United"
  },
  {
    question: "Who scored the winning goal for Chelsea in the 2012 Champions League final?",
    choices: ["Didier Drogba", "Frank Lampard", "Fernando Torres", "Juan Mata"],
    right_answer: "Didier Drogba"
  },
  {
    question: "Which country has the most OFC Nations Cup titles?",
    choices: ["Australia", "New Zealand", "Tahiti", "Fiji"],
    right_answer: "New Zealand"
  },
  {
    question: "Who is the all-time leading scorer for the English national team?",
    choices: ["Wayne Rooney", "Bobby Charlton", "Gary Lineker", "Harry Kane"],
    right_answer: "Harry Kane"
  },
  {
    question: "Which club has won the most Primeira Liga titles?",
    choices: ["Porto", "Benfica", "Sporting CP", "Braga"],
    right_answer: "Benfica"
  },
  {
    question: "Who was the first player to win the Puskás Award?",
    choices: ["Cristiano Ronaldo", "Lionel Messi", "Neymar", "Andrés Iniesta"],
    right_answer: "Cristiano Ronaldo"
  },
  {
    question: "Which country did Jay-Jay Okocha play for internationally?",
    choices: ["Ghana", "Nigeria", "Cameroon", "Ivory Coast"],
    right_answer: "Nigeria"
  },
  {
    question: "Who is the only player to have won the Champions League in three different decades?",
    choices: ["Paolo Maldini", "Clarence Seedorf", "Cristiano Ronaldo", "Ryan Giggs"],
    right_answer: "Paolo Maldini"
  },
  {
    question: "Which club did Xavi leave to join Al Sadd?",
    choices: ["Barcelona", "Bayern Munich", "Real Madrid", "Manchester United"],
    right_answer: "Barcelona"
  },
  {
    question: "Who scored the winning goal for France in the 2000 European Championship final?",
    choices: ["Zinedine Zidane", "Thierry Henry", "David Trezeguet", "Patrick Vieira"],
    right_answer: "David Trezeguet"
  },
  {
    question: "Which country has the most Arab Cup titles?",
    choices: ["Egypt", "Saudi Arabia", "Iraq", "Tunisia"],
    right_answer: "Iraq"
  },
  {
    question: "Who is the all-time leading scorer for the Argentine national team?",
    choices: ["Diego Maradona", "Gabriel Batistuta", "Lionel Messi", "Sergio Agüero"],
    right_answer: "Lionel Messi"
  },
  {
    question: "Which club has won the most A-League titles?",
    choices: ["Sydney FC", "Melbourne Victory", "Western Sydney Wanderers", "Brisbane Roar"],
    right_answer: "Sydney FC"
  },
  {
    question: "Who was the first player to win the FIFA Puskás Award?",
    choices: ["Cristiano Ronaldo", "Lionel Messi", "Neymar", "Zlatan Ibrahimović"],
    right_answer: "Cristiano Ronaldo"
  },
  {
    question: "Which country did Michael Laudrup play for internationally?",
    choices: ["Sweden", "Norway", "Denmark", "Finland"],
    right_answer: "Denmark"
  },
  {
    question: "Who is the only player to have scored in every minute of a Premier League match?",
    choices: ["No player has achieved this", "Alan Shearer", "Thierry Henry", "Wayne Rooney"],
    right_answer: "No player has achieved this"
  },
  {
    question: "Which club did Philipp Lahm play for throughout his entire professional career?",
    choices: ["Bayern Munich", "Borussia Dortmund", "Stuttgart", "Schalke"],
    right_answer: "Bayern Munich"
  },
  {
    question: "Who scored the winning goal for Manchester City in the 2012 Premier League title decider?",
    choices: ["Sergio Agüero", "David Silva", "Yaya Touré", "Carlos Tevez"],
    right_answer: "Sergio Agüero"
  },
  {
    question: "Which country has the most Caribbean Cup titles?",
    choices: ["Jamaica", "Trinidad and Tobago", "Cuba", "Haiti"],
    right_answer: "Trinidad and Tobago"
  },
  {
    question: "Who is the all-time leading scorer for the Belgian national team?",
    choices: ["Eden Hazard", "Romelu Lukaku", "Kevin De Bruyne", "Jan Ceulemans"],
    right_answer: "Romelu Lukaku"
  }
],

// hard
[
    { question: "Who is the only player to win the Ballon d'Or while playing for a club in the English Premier League?", choices: ["Cristiano Ronaldo", "Luka Modrić", "Michel Platini", "Stanley Matthews"], right_answer: "Stanley Matthews" },

    { question: "Which nation was the first to win a World Cup outside of its own continent?", choices: ["Brazil", "Argentina", "West Germany", "Italy"], right_answer: "Brazil" },

    { question: "Who was the top scorer of the 1994 World Cup, despite only playing in the final as a substitute?", choices: ["Romário", "Jorge Campos", "Oleg Salenko", "Christian Vieri"], right_answer: "Oleg Salenko" },

    { question: "Which player has scored in two separate Champions League finals for two different clubs?", choices: ["Cristiano Ronaldo", "Lionel Messi", "Cristiano Ronaldo & Mario Mandžukić", "Mario Mandžukić"], right_answer: "Mario Mandžukić" },

    { question: "Which country did striker Alfredo Di Stéfano represent internationally?", choices: ["Argentina only", "Spain only", "Argentina and Spain", "Argentina, Spain, and Colombia"], right_answer: "Argentina and Spain" },

    { question: "Who was the first African player to win the FIFA World Player of the Year award?", choices: ["George Weah", "Roger Milla", "Abedi Pele", "Jay-Jay Okocha"], right_answer: "George Weah" },

    { question: "Which club did Johan Cruyff play for when he won his third consecutive Ballon d'Or in 1974?", choices: ["Ajax", "Barcelona", "Feyenoord", "He was a free agent"], right_answer: "Barcelona" },

    { question: "In what year was the first-ever penalty shootout in a World Cup tournament?", choices: ["1974", "1978", "1982", "1986"], right_answer: "1982" },

    { question: "Which player holds the record for the most goals in a single UEFA European Championship tournament?", choices: ["Michel Platini", "Cristiano Ronaldo", "Marco van Basten", "Alan Shearer"], right_answer: "Michel Platini" },

    { question: "Who was the manager of Nottingham Forest during their back-to-back European Cup wins in 1979 and 1980?", choices: ["Brian Clough", "Bob Paisley", "Don Revie", "Bill Shankly"], right_answer: "Brian Clough" },

    { question: "Which nation has appeared in the most World Cup finals without ever winning the tournament?", choices: ["Netherlands", "Hungary", "Czechoslovakia", "Sweden"], right_answer: "Netherlands" },

    { question: "Who scored the winning goal for Porto in the 1987 European Cup final against Bayern Munich?", choices: ["Rabah Madjer", "Paulo Futre", "Fernando Gomes", "Juary"], right_answer: "Rabah Madjer" },

    { question: "Which Italian club was the first to win a European trophy?", choices: ["AC Milan", "Inter Milan", "Juventus", "AS Roma"], right_answer: "AC Milan" },

    { question: "Who is the only player to have won the World Cup, the European Cup, and the Ballon d'Or as a captain?", choices: ["Franz Beckenbauer", "Lothar Matthäus", "Bobby Moore", "Didi"], right_answer: "Franz Beckenbauer" },

    { question: "Which country did the 'Magical Magyars' represent?", choices: ["Hungary", "Austria", "Czechoslovakia", "Yugoslavia"], right_answer: "Hungary" },

    { question: "What was unique about the ball used in the 1970 World Cup final?", choices: ["It was the first with 32 panels", "It had no branding", "It was the first with black pentagons", "It was made of leather"], right_answer: "It was the first with 32 panels" },

    { question: "Who was the first goalkeeper to score a goal in a professional match?", choices: ["José Luis Chilavert", "René Higuita", "Jorge Campos", "There is no verified record"], right_answer: "There is no verified record" },

    { question: "Which player famously refused to be substituted while playing for Cameroon in the 1990 World Cup?", choices: ["Roger Milla", "Thomas N'Kono", "Cyrille Makanaky", "The entire team protested a substitution"], right_answer: "The entire team protested a substitution" },

    { question: "Who coached Greece to their surprise victory at UEFA Euro 2004?", choices: ["Otto Rehhagel", "Fernando Santos", "Angelos Anastasiadis", "Claudio Ranieri"], right_answer: "Otto Rehhagel" },

    { question: "Which club did Ferenc Puskás play for after leaving Hungary?", choices: ["Real Madrid", "Barcelona", "Juventus", "Atlético Madrid"], right_answer: "Real Madrid" },

    { question: "What is the name of the stadium that hosted the first-ever World Cup final in 1930?", choices: ["Estadio Centenario", "Estadio Monumental", "Estadio San Januario", "Estadio Nacional"], right_answer: "Estadio Centenario" },

    { question: "Which nation has won the African Cup of Nations the most times?", choices: ["Egypt", "Ghana", "Cameroon", "Nigeria"], right_answer: "Egypt" },

    { question: "Who was the first player to be sent off in a World Cup final?", choices: ["Pedro Monzón", "Gustavo Dezotti", "Marcel Desailly", "John Heitinga"], right_answer: "Pedro Monzón" },

    { question: "Which English club holds the record for the longest unbeaten run in all competitions?", choices: ["Arsenal (49 games)", "Liverpool (44 games)", "Nottingham Forest (42 games)", "Chelsea (40 games)"], right_answer: "Nottingham Forest (42 games)" },

    { question: "Who scored the 'Goal of the Century' against England in the 1986 World Cup?", choices: ["Diego Maradona", "Lionel Messi", "Gabriel Batistuta", "Juan Román Riquelme"], right_answer: "Diego Maradona" },

    { question: "Which country did the 'Busby Babes' represent?", choices: ["Manchester United", "England's national team", "Scotland's national team", "A youth team in Ireland"], right_answer: "Manchester United" },

    { question: "Who was the first substitute to score a hat-trick in a major European league?", choices: ["Jürgen Klinsmann", "Alan Shearer", "Robbie Fowler", "There is no verified record"], right_answer: "There is no verified record" },

    { question: "Which player has won the most Copa América titles?", choices: ["Lionel Messi", "Dani Alves", "Zizinho", "Norberto Méndez"], right_answer: "Norberto Méndez" },

    { question: "What was the original name of the FIFA World Cup trophy?", choices: ["Victory", "Jules Rimet Trophy", "World Cup", "The Golden Goddess"], right_answer: "Victory" },

    { question: "Who is the only player to have scored in every minute of a professional match?", choices: ["No one has achieved this", "Cristiano Ronaldo", "Lionel Messi", "Robert Lewandowski"], right_answer: "No one has achieved this" },

    { question: "Which club did the 'Invincibles' refer to in English football?", choices: ["Arsenal (2003-04)", "Liverpool (1987-88)", "Preston North End (1888-89)", "Manchester United (1998-99)"], right_answer: "Arsenal (2003-04)" },

    { question: "Who was the first player to win the European Golden Shoe while playing in the Dutch Eredivisie?", choices: ["Johan Cruyff", "Marco van Basten", "Ruud Geels", "Coen Dillen"], right_answer: "Coen Dillen" },

    { question: "Which nation has hosted the World Cup twice but never won it?", choices: ["Mexico", "Italy", "France", "Brazil"], right_answer: "Mexico" },

    { question: "Who scored the first-ever goal in the UEFA Champions League?", choices: ["Gary Lineker", "Jean-Pierre Papin", "Marco van Basten", "Brian Laudrup"], right_answer: "Gary Lineker" },

    { question: "Which player has made the most appearances in the history of the World Cup?", choices: ["Lothar Matthäus", "Cristiano Ronaldo", "Lionel Messi", "Paolo Maldini"], right_answer: "Lothar Matthäus" },

    { question: "What was the nickname of the Yugoslavian team that won the 1960 European Nations' Cup?", choices: ["The Golden Generation", "The Magical Magyars", "The Blue Stars", "The Yugoslav Lions"], right_answer: "The Golden Generation" },

    { question: "Who was the first African referee to officiate a World Cup final?", choices: ["Ali Bujsaim", "Jamal Al Ghandour", "Said Belqola", "No African has refereed a final"], right_answer: "Said Belqola" },

    { question: "Which club did the 'Team of the 80s' refer to in English football?", choices: ["Liverpool", "Everton", "Manchester United", "Arsenal"], right_answer: "Everton" },

    { question: "Who is the only player to have won the World Cup with two different national teams?", choices: ["Luis Monti", "Ferenc Puskás", "José Santamaría", "Alfredo Di Stéfano"], right_answer: "Luis Monti" },

    { question: "Which country did the 'Tiki-Taka' style of play originate from?", choices: ["Spain", "Netherlands", "Germany", "Argentina"], right_answer: "Spain" },

    { question: "Who was the first player to score a perfect hat-trick in a World Cup final?", choices: ["Geoff Hurst", "Pelé", "Gerd Müller", "No one has done it"], right_answer: "No one has done it" },

    { question: "Which club holds the record for the most consecutive league titles in Europe's top five leagues?", choices: ["Juventus (9)", "Bayern Munich (10)", "Real Madrid (5)", "Lyon (7)"], right_answer: "Juventus (9)" },

    { question: "Who was the first player to win the Ballon d'Or and the FIFA World Player of the Year award in the same year?", choices: ["Lothar Matthäus", "Marco van Basten", "Ronaldo Nazário", "Zinedine Zidane"], right_answer: "Lothar Matthäus" },

    { question: "Which nation has won the most UEFA European Championship titles?", choices: ["Germany", "Spain", "Italy", "France"], right_answer: "Germany" },

    { question: "Who scored the fastest hat-trick in the history of the World Cup?", choices: ["Milan Baroš", "Gerd Müller", "Gabriel Batistuta", "No official record exists"], right_answer: "No official record exists" },

    { question: "Which club did the 'Fergie's Fledglings' refer to?", choices: ["Manchester United's youth academy graduates", "A Scottish youth team", "A group of players at Aberdeen", "A nickname for Ryan Giggs"], right_answer: "Manchester United's youth academy graduates" },

    { question: "Who was the first player to be sent off in a World Cup match?", choices: ["Plácido Galindo", "Leonel Sánchez", "Zézé Moreira", "No one was sent off in the first World Cup"], right_answer: "Plácido Galindo" },

    { question: "Which country did the 'Golden Generation' refer to in the early 2000s?", choices: ["Portugal", "England", "Czech Republic", "Croatia"], right_answer: "Portugal" },

    { question: "Who is the only player to have scored in a World Cup final, a European Cup final, and a Copa América final?", choices: ["Pelé", "Diego Maradona", "Zinedine Zidane", "No one has achieved this"], right_answer: "No one has achieved this" },

    { question: "Which club was the first to win the European Cup with a perfect record?", choices: ["Ajax (1995)", "Manchester United (1999)", "Liverpool (1977)", "No team has done it"], right_answer: "No team has done it" },

    { question: "Who was the first player to win the Ballon d'Or while playing for a club outside of Europe?", choices: ["George Weah", "Roger Milla", "Abedi Pele", "No one has won it outside Europe"], right_answer: "George Weah" },

    { question: "Which nation has the most players in the FIFA 100 list?", choices: ["Brazil", "France", "Italy", "Argentina"], right_answer: "Brazil" },

    { question: "Who scored the first goal in the history of the Premier League?", choices: ["Brian Deane", "Alan Shearer", "Eric Cantona", "Teddy Sheringham"], right_answer: "Brian Deane" },

    { question: "Which club did the 'Team of the Century' refer to in South America?", choices: ["Peñarol", "River Plate", "Santos", "Independiente"], right_answer: "Peñarol" },

    { question: "Who was the first player to win the World Cup as a player and a manager?", choices: ["Mário Zagallo", "Franz Beckenbauer", "Didier Deschamps", "Rudi Völler"], right_answer: "Mário Zagallo" },

    { question: "Which country did the 'Wunderteam' represent?", choices: ["Austria", "Germany", "Switzerland", "Hungary"], right_answer: "Austria" },

    { question: "Who is the only player to have scored a hat-trick in a World Cup final?", choices: ["Geoff Hurst", "Pelé", "Gerd Müller", "No one has done it"], right_answer: "Geoff Hurst" },

    { question: "Which club holds the record for the most goals scored in a single season in Europe's top five leagues?", choices: ["Barcelona (2011-12)", "Real Madrid (2011-12)", "Bayern Munich (2012-13)", "Manchester City (2017-18)"], right_answer: "Barcelona (2011-12)" },

    { question: "Who was the first player to win the Ballon d'Or and the European Golden Shoe in the same year?", choices: ["Lionel Messi", "Cristiano Ronaldo", "Marco van Basten", "No one has done it"], right_answer: "No one has done it" },

    { question: "Which nation has won the most CONCACAF Gold Cup titles?", choices: ["Mexico", "United States", "Costa Rica", "Honduras"], right_answer: "Mexico" },

    { question: "Who scored the first goal in the history of the UEFA European Championship?", choices: ["Milan Galić", "Viktor Ponedelnik", "Slava Metreveli", "No goal was scored in the first final"], right_answer: "Milan Galić" },

    { question: "Which club did the 'Grande Torino' refer to?", choices: ["Torino's team of the 1940s", "Juventus' team of the 1990s", "AC Milan's team of the 1980s", "Inter Milan's team of the 1960s"], right_answer: "Torino's team of the 1940s" },

    { question: "Who was the first player to be sent off in a World Cup final and a European Cup final?", choices: ["Jens Lehmann", "Eric Cantona", "No player has achieved this", "Patrick Vieira"], right_answer: "No player has achieved this" },

    { question: "Which country did the 'Red Devils' nickname originate from?", choices: ["Belgium", "England", "Germany", "Spain"], right_answer: "Belgium" },

    { question: "Who is the only player to have won the World Cup, the Copa América, and the UEFA Champions League?", choices: ["Dani Alves", "Ronaldinho", "Rivaldo", "No one has achieved this"], right_answer: "Dani Alves" },

    { question: "Which club was the first to win the European Cup with a team entirely composed of native players?", choices: ["Celtic (1967)", "Benfica (1961)", "Real Madrid (1956)", "No team has done it"], right_answer: "Celtic (1967)" },

    { question: "Who was the first player to win the Ballon d'Or and the FIFA Puskás Award in the same year?", choices: ["Lionel Messi", "Cristiano Ronaldo", "No one has done it", "Luka Modrić"], right_answer: "No one has done it" },

    { question: "Which nation has the most players in the history of the Ballon d'Or top three?", choices: ["Germany", "Netherlands", "Brazil", "Argentina"], right_answer: "Germany" },

    { question: "Who scored the first goal in the history of the FIFA Club World Cup?", choices: ["Romário", "Ronaldo", "No goal was scored in the first final", "The competition started in 2000"], right_answer: "Romário" },

    { question: "Which club did the 'Barcelona Dream Team' refer to?", choices: ["Johan Cruyff's Barcelona", "Pep Guardiola's Barcelona", "Frank Rijkaard's Barcelona", "Luis Enrique's Barcelona"], right_answer: "Johan Cruyff's Barcelona" },

    { question: "Who was the first player to win the World Cup with three different national teams?", choices: ["Pelé", "Dani Alves", "No one has achieved this", "Lothar Matthäus"], right_answer: "No one has achieved this" },

    { question: "Which country did the 'Azzurri' nickname originate from?", choices: ["Italy", "Argentina", "Uruguay", "France"], right_answer: "Italy" },

    { question: "Who is the only player to have scored in a World Cup final, a European Championship final, and a Champions League final?", choices: ["Cristiano Ronaldo", "Lionel Messi", "No one has achieved this", "Gerd Müller"], right_answer: "No one has achieved this" },

    { question: "Which club holds the record for the most consecutive wins in the UEFA Champions League?", choices: ["Bayern Munich (15)", "Real Madrid (10)", "Ajax (9)", "No team has a long streak"], right_answer: "Bayern Munich (15)" },

    { question: "Who was the first player to win the Ballon d'Or and the FIFA The Best award in the same year?", choices: ["Cristiano Ronaldo", "Lionel Messi", "Luka Modrić", "No one has done it"], right_answer: "Cristiano Ronaldo" },

    { question: "Which nation has won the most AFC Asian Cup titles?", choices: ["Japan", "Saudi Arabia", "Iran", "South Korea"], right_answer: "Japan" },

    { question: "Who scored the first goal in the history of the UEFA Nations League?", choices: ["Timo Werner", "Romelu Lukaku", "No goal was scored in the first final", "The competition started in 2018"], right_answer: "Timo Werner" },

    { question: "Which club did the 'Galácticos' refer to?", choices: ["Real Madrid's team of the early 2000s", "Barcelona's team of the 1990s", "Manchester United's team of the 2000s", "Juventus' team of the 2010s"], right_answer: "Real Madrid's team of the early 2000s" },

    { question: "Who was the first player to be sent off in a World Cup final and a European Championship final?", choices: ["John Heitinga", "Laurent Blanc", "No player has achieved this", "Patrick Vieira"], right_answer: "No player has achieved this" },

    { question: "Which country did the 'Samba Boys' nickname originate from?", choices: ["Brazil", "Argentina", "Portugal", "Spain"], right_answer: "Brazil" },

    { question: "Who is the only player to have won the World Cup, the UEFA European Championship, and the UEFA Champions League?", choices: ["Franz Beckenbauer", "Lothar Matthäus", "No one has achieved this", "Xavi Hernández"], right_answer: "No one has achieved this" },

    { question: "Which club was the first to win the European Cup with a team featuring no foreign players?", choices: ["Celtic (1967)", "Benfica (1961)", "Real Madrid (1956)", "No team has done it"], right_answer: "Celtic (1967)" },

    { question: "Who was the first player to win the Ballon d'Or and the UEFA Men's Player of the Year award in the same year?", choices: ["Franck Ribéry", "Lionel Messi", "Cristiano Ronaldo", "No one has done it"], right_answer: "Franck Ribéry" },

    { question: "Which nation has the most players in the history of the FIFA FIFPro World11?", choices: ["Spain", "Brazil", "Germany", "Argentina"], right_answer: "Spain" },

    { question: "Who scored the first goal in the history of the UEFA Women's Champions League?", choices: ["Marta", "Birgit Prinz", "No goal was scored in the first final", "The competition started in 2001"], right_answer: "Birgit Prinz" },

    { question: "Which club did the 'Invincibles' refer to in French football?", choices: ["Saint-Étienne (1970s)", "Marseille (1990s)", "Lyon (2000s)", "Paris Saint-Germain (2010s)"], right_answer: "Saint-Étienne (1970s)" },

    { question: "Who was the first player to win the World Cup with four different national teams?", choices: ["Pelé", "Dani Alves", "No one has achieved this", "Lothar Matthäus"], right_answer: "No one has achieved this" },

    { question: "Which country did the 'El Tri' nickname originate from?", choices: ["Mexico", "Argentina", "Chile", "Colombia"], right_answer: "Mexico" },

    { question: "Who is the only player to have scored in a World Cup final, a Copa América final, and a UEFA Champions League final?", choices: ["Pelé", "Diego Maradona", "No one has achieved this", "Ronaldinho"], right_answer: "No one has achieved this" },

    { question: "Which club holds the record for the most goals scored by a single player in a UEFA Champions League season?", choices: ["Cristiano Ronaldo (17)", "Lionel Messi (14)", "Robert Lewandowski (15)", "No official record exists"], right_answer: "Cristiano Ronaldo (17)" },

    { question: "Who was the first player to win the Ballon d'Or and the UEFA Best Player in Europe award in the same year?", choices: ["Lionel Messi", "Cristiano Ronaldo", "Franck Ribéry", "No one has done it"], right_answer: "Lionel Messi" },

    { question: "Which nation has won the most OFC Nations Cup titles?", choices: ["New Zealand", "Australia", "Tahiti", "Fiji"], right_answer: "New Zealand" },

    { question: "Who scored the first goal in the history of the UEFA European Championship final tournament?", choices: ["Milan Galić", "Viktor Ponedelnik", "Slava Metreveli", "No goal was scored in the first final"], right_answer: "Milan Galić" },

    { question: "Which club did the 'Team of the 90s' refer to in Italian football?", choices: ["AC Milan", "Inter Milan", "Juventus", "Parma"], right_answer: "AC Milan" },

    { question: "Who was the first player to be sent off in a World Cup final and a Copa América final?", choices: ["Luis Monti", "Diego Maradona", "No player has achieved this", "Juan Román Riquelme"], right_answer: "No player has achieved this" },

    { question: "Which country did the 'Socceroos' nickname originate from?", choices: ["Australia", "New Zealand", "South Africa", "Canada"], right_answer: "Australia" },

    { question: "Who is the only player to have won the World Cup, the UEFA European Championship, and the Copa América?", choices: ["Dani Alves", "Ronaldinho", "No one has achieved this", "Pelé"], right_answer: "No one has achieved this" },

    { question: "Which club was the first to win the European Cup with a team featuring players from five different continents?", choices: ["Real Madrid (2014)", "Barcelona (2009)", "Manchester United (2008)", "No team has done it"], right_answer: "No team has done it" },

    { question: "Who was the first player to win the Ballon d'Or and the FIFA Club World Cup Golden Ball in the same year?", choices: ["Lionel Messi", "Cristiano Ronaldo", "No one has done it", "Luka Modrić"], right_answer: "No one has done it" },

    { question: "Which nation has the most players in the history of the UEFA Team of the Year?", choices: ["Spain", "Brazil", "Germany", "Italy"], right_answer: "Spain" },

    { question: "Who scored the first goal in the history of the FIFA Confederations Cup?", choices: ["Romário", "Ronaldo", "No goal was scored in the first final", "The competition started in 1992"], right_answer: "Romário" },

    { question: "Which club did the 'Old Firm' refer to?", choices: ["Celtic and Rangers", "Liverpool and Everton", "Manchester United and Manchester City", "AC Milan and Inter Milan"], right_answer: "Celtic and Rangers" },

    { question: "Who was the first player to win the World Cup with five different national teams?", choices: ["Pelé", "Dani Alves", "No one has achieved this", "Lothar Matthäus"], right_answer: "No one has achieved this" },

    { question: "Which country did the 'Three Lions' nickname originate from?", choices: ["England", "Scotland", "Wales", "Northern Ireland"], right_answer: "England" },

    { question: "Who is the only player to have scored in a World Cup final, a UEFA European Championship final, and a Copa América final?", choices: ["Pelé", "Diego Maradona", "No one has achieved this", "Lionel Messi"], right_answer: "No one has achieved this" }
]
]


const historyQuestions = [
// easy
[
  { question: "Who is credited with discovering America in 1492 for Spain?", choices: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "John Cabot"], right_answer: "Christopher Columbus" },
  { question: "Which ancient civilization built the pyramids at Giza?", choices: ["Egyptians", "Romans", "Greeks", "Persians"], right_answer: "Egyptians" },
  { question: "Which empire was ruled by Julius Caesar and later Augustus?", choices: ["Roman Empire", "Ottoman Empire", "Mongol Empire", "Aztec Empire"], right_answer: "Roman Empire" },
  { question: "Which explorer completed the first circumnavigation of the Earth (his expedition)?", choices: ["Ferdinand Magellan", "Marco Polo", "Leif Erikson", "Henry Hudson"], right_answer: "Ferdinand Magellan" },
  { question: "Which people are known for their longships and raids across Europe in the early Middle Ages?", choices: ["Vikings", "Mongols", "Huns", "Franks"], right_answer: "Vikings" },
  { question: "What was the main language of the Roman Empire?", choices: ["Latin", "Greek", "Arabic", "German"], right_answer: "Latin" },
  { question: "Which war was fought between the North and South regions of the United States from 1861–1865?", choices: ["American Civil War", "World War I", "Spanish-American War", "War of 1812"], right_answer: "American Civil War" },
  { question: "Who was the first President of the United States?", choices: ["George Washington", "Thomas Jefferson", "Abraham Lincoln", "John Adams"], right_answer: "George Washington" },
  { question: "Which revolution began in 1789 and led to major political change in France?", choices: ["The French Revolution", "The Russian Revolution", "The Industrial Revolution", "The Glorious Revolution"], right_answer: "The French Revolution" },
  { question: "What ancient city-state was famous for democracy and philosophers like Plato and Socrates?", choices: ["Athens", "Sparta", "Carthage", "Rome"], right_answer: "Athens" },
  { question: "Which famous ship sank in 1912 on its maiden voyage?", choices: ["RMS Titanic", "HMS Beagle", "USS Constitution", "Santa Maria"], right_answer: "RMS Titanic" },
  { question: "Who led India's nonviolent independence movement against British rule?", choices: ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhas Chandra Bose", "Bhagat Singh"], right_answer: "Mahatma Gandhi" },
  { question: "Which empire was founded by Genghis Khan?", choices: ["Mongol Empire", "Ottoman Empire", "Persian Empire", "Byzantine Empire"], right_answer: "Mongol Empire" },
  { question: "What wall divided East and West Berlin from 1961 to 1989?", choices: ["The Berlin Wall", "Hadrian's Wall", "The Great Wall", "The Iron Curtain"], right_answer: "The Berlin Wall" },
  { question: "Which city was the center of the Byzantine Empire after the fall of Rome?", choices: ["Constantinople", "Carthage", "Alexandria", "Athens"], right_answer: "Constantinople" },
  { question: "Who wrote the Declaration of Independence of the United States (primary author)?", choices: ["Thomas Jefferson", "Benjamin Franklin", "James Madison", "John Hancock"], right_answer: "Thomas Jefferson" },
  { question: "Which ancient wonder was a statue of the Greek god that stood in Rhodes?", choices: ["Colossus of Rhodes", "Lighthouse of Alexandria", "Statue of Zeus", "Mausoleum at Halicarnassus"], right_answer: "Colossus of Rhodes" },
  { question: "Which event started on October 29, 1929 and triggered the Great Depression?", choices: ["Stock Market Crash (Black Tuesday)", "Start of World War II", "Spanish Flu", "Pearl Harbor attack"], right_answer: "Stock Market Crash (Black Tuesday)" },
  { question: "Which civilization created the system of writing known as cuneiform?", choices: ["Sumerians", "Egyptians", "Romans", "Greeks"], right_answer: "Sumerians" },
  { question: "Who was the British Prime Minister during most of World War II?", choices: ["Winston Churchill", "Neville Chamberlain", "Clement Attlee", "Tony Blair"], right_answer: "Winston Churchill" },
  { question: "Which ruler is famous for the Code of Hammurabi?", choices: ["Hammurabi", "Nebuchadnezzar", "Ramses II", "Cyrus the Great"], right_answer: "Hammurabi" },
  { question: "What was the name of the ship used by Charles Darwin on his voyage?", choices: ["HMS Beagle", "Santa Maria", "Mayflower", "Endeavour"], right_answer: "HMS Beagle" },
  { question: "Which 15th–16th century movement challenged the Catholic Church and led to Protestantism?", choices: ["The Protestant Reformation", "The Renaissance", "The Enlightenment", "Counter-Reformation"], right_answer: "The Protestant Reformation" },
  { question: "Which empire built Machu Picchu in the Andes?", choices: ["Inca Empire", "Maya Empire", "Aztec Empire", "Olmec Civilization"], right_answer: "Inca Empire" },
  { question: "Which battle in 1066 led to Norman rule of England?", choices: ["Battle of Hastings", "Battle of Agincourt", "Battle of Waterloo", "Battle of Tours"], right_answer: "Battle of Hastings" },
  { question: "Which document, signed in 1215, limited the power of the English king?", choices: ["Magna Carta", "English Bill of Rights", "Treaty of Westphalia", "The Petition of Right"], right_answer: "Magna Carta" },
  { question: "Who discovered penicillin by accident?", choices: ["Alexander Fleming", "Louis Pasteur", "Edward Jenner", "Robert Koch"], right_answer: "Alexander Fleming" },
  { question: "Which country launched the first artificial satellite, Sputnik, in 1957?", choices: ["Soviet Union", "United States", "China", "United Kingdom"], right_answer: "Soviet Union" },
  { question: "Which city-state was famous for its military society and discipline in ancient Greece?", choices: ["Sparta", "Athens", "Thebes", "Corinth"], right_answer: "Sparta" },
  { question: "What historic route connected Europe to Asia for trade and cultural exchange?", choices: ["The Silk Road", "The Royal Road", "The Amber Road", "The Spice Route"], right_answer: "The Silk Road" },
  { question: "Who was the famous female pharaoh who ruled Egypt and promoted trade?", choices: ["Hatshepsut", "Cleopatra", "Nefertiti", "Merneith"], right_answer: "Hatshepsut" },
  { question: "Which U.S. President issued the Emancipation Proclamation freeing slaves in Confederate states?", choices: ["Abraham Lincoln", "Thomas Jefferson", "Andrew Jackson", "Ulysses S. Grant"], right_answer: "Abraham Lincoln" },
  { question: "Which ancient empire was centered in modern-day Iran and known for its road system?", choices: ["Persian (Achaemenid) Empire", "Roman Empire", "Macedonian Empire", "Maurya Empire"], right_answer: "Persian (Achaemenid) Empire" },
  { question: "Who painted the ceiling of the Sistine Chapel?", choices: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], right_answer: "Michelangelo" },
  { question: "Which movement in Europe emphasized reason, science, and individual rights in the 17th–18th centuries?", choices: ["The Enlightenment", "The Renaissance", "Romanticism", "The Reformation"], right_answer: "The Enlightenment" },
  { question: "What year did World War I begin?", choices: ["1914", "1939", "1861", "1918"], right_answer: "1914" },
  { question: "Which ancient city was destroyed by the eruption of Mount Vesuvius in 79 AD?", choices: ["Pompeii", "Herculaneum", "Rome", "Ostia"], right_answer: "Pompeii" },
  { question: "Who led the Soviet Union during World War II?", choices: ["Joseph Stalin", "Vladimir Lenin", "Nikita Khrushchev", "Mikhail Gorbachev"], right_answer: "Joseph Stalin" },
  { question: "Which medieval institution combined religious belief, pilgrimage, and monasteries in Europe?", choices: ["The Christian Church (Medieval Church)", "The Roman Senate", "Hindu Ashrams", "Shinto Shrines"], right_answer: "The Christian Church (Medieval Church)" },
  { question: "Which voyage is Christopher Columbus credited with making in 1492?", choices: ["Crossing the Atlantic to the Americas", "Sailing around Africa to India", "First circumnavigation", "Reaching Australia"], right_answer: "Crossing the Atlantic to the Americas" },
  { question: "Who was the first emperor of unified China (Qin Dynasty)?", choices: ["Qin Shi Huang", "Liu Bang", "Sun Yat-sen", "Kublai Khan"], right_answer: "Qin Shi Huang" },
  { question: "Which document declared that 'all men are created equal' in 1776?", choices: ["United States Declaration of Independence", "Magna Carta", "English Bill of Rights", "Treaty of Paris"], right_answer: "United States Declaration of Independence" },
  { question: "Which empire built the Colosseum in Rome?", choices: ["Roman Empire", "Byzantine Empire", "Ottoman Empire", "Greek Empire"], right_answer: "Roman Empire" },
  { question: "Which explorer is known for reaching India by sailing around Africa (to the Cape of Good Hope)?", choices: ["Vasco da Gama", "Christopher Columbus", "Amerigo Vespucci", "James Cook"], right_answer: "Vasco da Gama" },
  { question: "Which conflict involved trench warfare on the Western Front?", choices: ["World War I", "World War II", "Korean War", "Vietnam War"], right_answer: "World War I" },
  { question: "Which ancient Chinese invention significantly improved printing and knowledge spread (movable type was later)?", choices: ["Paper", "Gunpowder", "Compass", "Silk"], right_answer: "Paper" },
  { question: "Who was the famous civil rights leader who gave the 'I Have a Dream' speech in 1963?", choices: ["Martin Luther King Jr.", "Malcolm X", "Rosa Parks", "Frederick Douglass"], right_answer: "Martin Luther King Jr." },
  { question: "Which empire's capital was Tenochtitlan (modern Mexico City) before Spanish conquest?", choices: ["Aztec Empire", "Inca Empire", "Maya Civilization", "Olmec Civilization"], right_answer: "Aztec Empire" },
  { question: "Which 19th-century invention by Eli Whitney revolutionized cotton processing?", choices: ["Cotton gin", "Steam engine", "Telegraph", "Spinning jenny"], right_answer: "Cotton gin" },
  { question: "Which famous wall was built across northern Britain by the Romans to keep out tribes?", choices: ["Hadrian's Wall", "The Great Wall of China", "Antonine Wall", "The Berlin Wall"], right_answer: "Hadrian's Wall" },
  { question: "Who was Queen of Egypt and had a famous relationship with Julius Caesar and Mark Antony?", choices: ["Cleopatra", "Nefertiti", "Hatshepsut", "Sobekneferu"], right_answer: "Cleopatra" },
  { question: "Which 18th–19th century period saw major changes in manufacturing and transport?", choices: ["Industrial Revolution", "Agricultural Revolution", "Renaissance", "Enlightenment"], right_answer: "Industrial Revolution" },
  { question: "Which French general became Emperor of France in the early 19th century?", choices: ["Napoleon Bonaparte", "Louis XVI", "Charles de Gaulle", "Joan of Arc"], right_answer: "Napoleon Bonaparte" },
  { question: "Which ancient people built the city of Carthage and were famous sailors and traders?", choices: ["Phoenicians", "Romans", "Greeks", "Persians"], right_answer: "Phoenicians" },
  { question: "What was the name of the trade and military alliance founded in 1949 among Western countries?", choices: ["NATO", "Warsaw Pact", "EU", "League of Nations"], right_answer: "NATO" },
  { question: "Which Asian explorer traveled widely and recorded his journeys in the 13th century?", choices: ["Marco Polo", "Ibn Battuta", "Zheng He", "Vasco da Gama"], right_answer: "Marco Polo" },
  { question: "Which revolution in Russia in 1917 led to the creation of the Soviet Union?", choices: ["Russian Revolution", "French Revolution", "Industrial Revolution", "Meiji Restoration"], right_answer: "Russian Revolution" },
  { question: "Which famous American document begins with 'We the People'?", choices: ["The United States Constitution", "The Declaration of Independence", "Bill of Rights", "Emancipation Proclamation"], right_answer: "The United States Constitution" },
  { question: "Which period in Europe saw a renewed interest in classical art and learning from the 14th to 17th centuries?", choices: ["The Renaissance", "The Enlightenment", "The Dark Ages", "The Reformation"], right_answer: "The Renaissance" },
  { question: "Which Portuguese prince is known for sponsoring many early voyages of exploration?", choices: ["Prince Henry the Navigator", "Prince Philip", "Prince Ferdinand", "Prince John"], right_answer: "Prince Henry the Navigator" },
  { question: "Which African kingdom was famous for its wealth and the ruler Mansa Musa?", choices: ["Mali Empire", "Songhai Empire", "Ghana Empire", "Benin Kingdom"], right_answer: "Mali Empire" },
  { question: "Which document ended World War I and imposed terms on Germany in 1919?", choices: ["Treaty of Versailles", "Treaty of Tordesillas", "Yalta Agreement", "Treaty of Paris"], right_answer: "Treaty of Versailles" },
  { question: "Who led the nonviolent Salt March in India in 1930?", choices: ["Mahatma Gandhi", "Subhas Chandra Bose", "Jawaharlal Nehru", "Sardar Patel"], right_answer: "Mahatma Gandhi" },
  { question: "Which emperor is known for building a giant 6th-century Byzantine church, Hagia Sophia, renovation?", choices: ["Emperor Justinian I", "Constantine the Great", "Charlemagne", "Augustus"], right_answer: "Emperor Justinian I" },
  { question: "Which U.S. state was the site of the 1803 purchase doubling U.S. territory from France?", choices: ["Louisiana (Louisiana Purchase)", "Texas", "Florida", "Alaska"], right_answer: "Louisiana (Louisiana Purchase)" },
  { question: "Which sea-faring civilization developed the calendar and pyramids in Mesoamerica?", choices: ["Maya", "Inca", "Aztec", "Olmec"], right_answer: "Maya" },
  { question: "Which movement fought for women's right to vote in the late 19th and early 20th centuries?", choices: ["Women's suffrage movement", "Abolitionist movement", "Temperance movement", "Labor movement"], right_answer: "Women's suffrage movement" },
  { question: "Which 20th-century conflict was fought from 1939 to 1945?", choices: ["World War II", "World War I", "Korean War", "Vietnam War"], right_answer: "World War II" },
  { question: "Which continent is considered the origin of modern humans according to most scientists?", choices: ["Africa", "Asia", "Europe", "Australia"], right_answer: "Africa" },
  { question: "What name is given to the series of meetings that reorganized Europe after Napoleon's defeat in 1815?", choices: ["Congress of Vienna", "Treaty of Utrecht", "Yalta Conference", "Potsdam Conference"], right_answer: "Congress of Vienna" },
  { question: "Which Asian admiral led large Chinese treasure voyages in the early 15th century?", choices: ["Zheng He", "Kublai Khan", "Yongle", "Ibn Battuta"], right_answer: "Zheng He" },
  { question: "Which English king was executed after the English Civil War in 1649?", choices: ["Charles I", "Henry VIII", "George III", "Edward VI"], right_answer: "Charles I" },
  { question: "Which famous landmark in India was built by Mughal Emperor Shah Jahan as a tomb?", choices: ["Taj Mahal", "Red Fort", "Qutub Minar", "Gateway of India"], right_answer: "Taj Mahal" },
  { question: "Which ancient Greek king conquered Persia and created a large empire in the 4th century BC?", choices: ["Alexander the Great", "Pericles", "Philip II", "Homer"], right_answer: "Alexander the Great" },
  { question: "Which empire controlled much of the Middle East and Eastern Europe from the 14th to early 20th century?", choices: ["Ottoman Empire", "Mongol Empire", "Roman Empire", "Persian Empire"], right_answer: "Ottoman Empire" },
  { question: "Which treaty in 1494 divided newly discovered lands between Spain and Portugal?", choices: ["Treaty of Tordesillas", "Treaty of Versailles", "Treaty of Utrecht", "Treaty of Paris"], right_answer: "Treaty of Tordesillas" },
  { question: "Who invented the telephone in the 19th century (commonly credited)?", choices: ["Alexander Graham Bell", "Thomas Edison", "Guglielmo Marconi", "Nikola Tesla"], right_answer: "Alexander Graham Bell" },
  { question: "Which famous document, signed in 1666, limited the powers of the English monarchy later on? (Hint: earlier than it but related)", choices: ["English Bill of Rights (1689)", "Magna Carta", "Habeas Corpus Act", "Act of Settlement"], right_answer: "English Bill of Rights (1689)" },
  { question: "Which leader is associated with the unification of Germany in 1871?", choices: ["Otto von Bismarck", "Kaiser Wilhelm II", "Napoleon III", "Frederick the Great"], right_answer: "Otto von Bismarck" },
  { question: "Which ancient civilization built extensive roads across the Andes and had a capital at Cuzco?", choices: ["Inca", "Maya", "Aztec", "Toltec"], right_answer: "Inca" },
  { question: "Which 20th-century leader is associated with the anti-apartheid movement and became South Africa's president in 1994?", choices: ["Nelson Mandela", "Desmond Tutu", "F. W. de Klerk", "Robert Mugabe"], right_answer: "Nelson Mandela" },
  { question: "Who was the English naturalist who proposed the theory of evolution by natural selection?", choices: ["Charles Darwin", "Alfred Russel Wallace", "Gregor Mendel", "Louis Pasteur"], right_answer: "Charles Darwin" },
  { question: "Which empire's legal code is the basis for many modern civil law systems and compiled under Emperor Justinian?", choices: ["Byzantine (Justinian) Code", "Roman Republic Law", "Napoleonic Code", "English Common Law"], right_answer: "Byzantine (Justinian) Code" },
  { question: "Which country was split into North and South after World War II and later fought a war in the 1950s?", choices: ["Korea", "Vietnam", "Germany", "China"], right_answer: "Korea" },
  { question: "Which famous U.S. purchase in 1867 added a large northern territory from Russia?", choices: ["Alaska Purchase", "Louisiana Purchase", "Gadsden Purchase", "Florida Purchase"], right_answer: "Alaska Purchase" },
  { question: "Which ancient civilization is known for building ziggurats and inventing the wheel?", choices: ["Mesopotamians (Sumerians)", "Egyptians", "Indus Valley", "Chinese"], right_answer: "Mesopotamians (Sumerians)" },
  { question: "What was the main cause that sparked World War I in 1914 (immediate event)?", choices: ["Assassination of Archduke Franz Ferdinand", "Invasion of Poland", "Zimmermann Telegram", "Sinking of Lusitania"], right_answer: "Assassination of Archduke Franz Ferdinand" },
  { question: "Which U.S. President led the country during the Great Depression and World War II?", choices: ["Franklin D. Roosevelt", "Herbert Hoover", "Harry S. Truman", "Dwight D. Eisenhower"], right_answer: "Franklin D. Roosevelt" },
  { question: "Which empire ruled India before British colonial rule and was replaced over time by the British East India Company?", choices: ["Mughal Empire", "Maurya Empire", "Gupta Empire", "Maratha Empire"], right_answer: "Mughal Empire" },
  { question: "Which ancient city is famous for its hanging gardens, often associated with King Nebuchadnezzar II?", choices: ["Babylon", "Nineveh", "Ur", "Samarkand"], right_answer: "Babylon" },
  { question: "Who was the Prime Minister who led the UK into World War I and later signed the Treaty of Versailles terms? (Hint: wartime PM)", choices: ["David Lloyd George", "Winston Churchill", "Neville Chamberlain", "Clement Attlee"], right_answer: "David Lloyd George" },
  { question: "Which crop originating in the Americas drastically changed diets in Europe after Columbian exchange?", choices: ["Potatoes", "Wheat", "Rice", "Barley"], right_answer: "Potatoes" },
  { question: "Which ancient people are known for their philosophers Socrates, Plato, and Aristotle?", choices: ["Greeks", "Romans", "Persians", "Egyptians"], right_answer: "Greeks" },
  { question: "Which 20th-century conflict involved North Vietnam and heavy U.S. involvement in the 1960s–70s?", choices: ["Vietnam War", "Korean War", "Gulf War", "World War II"], right_answer: "Vietnam War" },
  { question: "Which French king was executed during the French Revolution?", choices: ["Louis XVI", "Louis XIV", "Napoleon", "Charles X"], right_answer: "Louis XVI" },
  { question: "Which ancient Greek epic is attributed to Homer and includes the Iliad and the Odyssey?", choices: ["Homeric epics", "Aesop's Fables", "Theogony", "Metamorphoses"], right_answer: "Homeric epics" },
  { question: "Which major trade route connected the Americas, Europe, and Africa in the early modern period and included the slave trade?", choices: ["The Atlantic triangular trade", "The Silk Road", "The Spice Route", "The Columbian Exchange"], right_answer: "The Atlantic triangular trade" },
  { question: "Which empire defeated the Byzantine Empire and captured Constantinople in 1453?", choices: ["Ottoman Empire", "Mongol Empire", "Persian Empire", "Holy Roman Empire"], right_answer: "Ottoman Empire" },
  { question: "Which era is known for explorers like Cook, Magellan, and Vasco da Gama expanding global navigation?", choices: ["Age of Exploration", "Renaissance", "Industrial Revolution", "Enlightenment"], right_answer: "Age of Exploration" },
  { question: "Which Italian artist painted the Mona Lisa?", choices: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Titian"], right_answer: "Leonardo da Vinci" },
  { question: "Who led the Protestant Reformation by nailing the Ninety-Five Theses in 1517?", choices: ["Martin Luther", "John Calvin", "Henry VIII", "Desiderius Erasmus"], right_answer: "Martin Luther" },
  { question: "Which South American country was the center of the Inca Empire?", choices: ["Peru", "Brazil", "Colombia", "Chile"], right_answer: "Peru" },
  { question: "Which international organization was created after World War II to promote peace and cooperation among nations?", choices: ["United Nations", "League of Nations", "NATO", "European Union"], right_answer: "United Nations" },
  { question: "Which invention by the Wright brothers first achieved powered flight in 1903?", choices: ["Airplane", "Helicopter", "Hot air balloon", "Glider"], right_answer: "Airplane" },
  { question: "Which 19th-century Italian leader worked to unify Italy (Risorgimento)?", choices: ["Giuseppe Garibaldi", "Giuseppe Mazzini", "Camillo Cavour", "Victor Emmanuel II"], right_answer: "Giuseppe Garibaldi" },
  { question: "Which ancient Indian religion's texts include the Vedas?", choices: ["Hinduism", "Buddhism", "Jainism", "Sikhism"], right_answer: "Hinduism" },
  { question: "Which major canal opened in 1869 connecting the Mediterranean to the Red Sea?", choices: ["Suez Canal", "Panama Canal", "Kiel Canal", "Erie Canal"], right_answer: "Suez Canal" },
  { question: "Which global conflict included the D-Day Allied landings in Normandy in 1944?", choices: ["World War II", "World War I", "Korean War", "Vietnam War"], right_answer: "World War II" },
  { question: "Which civilization used hieroglyphics as a writing system?", choices: ["Ancient Egyptians", "Romans", "Babylonians", "Greeks"], right_answer: "Ancient Egyptians" },
  { question: "Who was the British nurse famous for her work during the Crimean War and founding modern nursing?", choices: ["Florence Nightingale", "Mary Seacole", "Clara Barton", "Dorothea Dix"], right_answer: "Florence Nightingale" },
  { question: "Which U.S. amendment abolished slavery in 1865?", choices: ["13th Amendment", "14th Amendment", "15th Amendment", "1st Amendment"], right_answer: "13th Amendment" },
  { question: "Which Polish astronomer proposed that the Earth orbits the Sun (heliocentric model) in the Renaissance?", choices: ["Nicolaus Copernicus", "Galileo Galilei", "Johannes Kepler", "Tycho Brahe"], right_answer: "Nicolaus Copernicus" },
  { question: "Which city was the capital of the Aztec Empire and located on an island in a lake?", choices: ["Tenochtitlan", "Cuzco", "Teotihuacan", "Chichen Itza"], right_answer: "Tenochtitlan" },
  { question: "Which 20th-century movement sought independence for many African colonies after World War II?", choices: ["Decolonization", "Industrialization", "Cold War", "Pan-Americanism"], right_answer: "Decolonization" },
  { question: "Which war ended with the Treaty of Guadalupe Hidalgo in 1848, ceding territory to the USA?", choices: ["Mexican-American War", "Spanish-American War", "Mexican Revolution", "War of 1812"], right_answer: "Mexican-American War" },
  { question: "Which civilization built stone cities like Stonehenge and had prehistoric monuments in Britain?", choices: ["Neolithic peoples (prehistoric Britons)", "Romans", "Vikings", "Anglo-Saxons"], right_answer: "Neolithic peoples (prehistoric Britons)" },
  { question: "Which leader is associated with the founding of modern Turkey in 1923?", choices: ["Mustafa Kemal Atatürk", "Sultan Mehmed II", "Abdülhamid II", "Enver Pasha"], right_answer: "Mustafa Kemal Atatürk" },
  { question: "Which famous medieval Islamic scholar wrote influential works in medicine, known in the West as Avicenna?", choices: ["Ibn Sina", "Al-Khwarizmi", "Ibn Battuta", "Al-Farabi"], right_answer: "Ibn Sina" },
  { question: "Which early modern European conflict (1618–1648) involved religion and power and ended with the Peace of Westphalia?", choices: ["Thirty Years' War", "Hundred Years' War", "Seven Years' War", "War of the Roses"], right_answer: "Thirty Years' War" },
  { question: "Which country was the first to give women the right to vote (nationally) in the early 20th century?", choices: ["New Zealand", "United States", "United Kingdom", "France"], right_answer: "New Zealand" },
  { question: "Which revolutionary leader helped liberate many South American countries from Spanish rule (famous liberator)?", choices: ["Simón Bolívar", "José de San Martín", "Che Guevara", "Antonio José de Sucre"], right_answer: "Simón Bolívar" },
  { question: "Which major project opened in 1914 connecting the Atlantic and Pacific Oceans for shipping?", choices: ["Panama Canal", "Suez Canal", "Kanal of Kiel", "Erie Canal"], right_answer: "Panama Canal" },
  { question: "Which ancient Mediterranean island civilization is known for the city of Knossos?", choices: ["Minoan civilization", "Mycenaean civilization", "Phoenicians", "Etruscans"], right_answer: "Minoan civilization" },
  { question: "Which 19th-century U.S. event involved mass migration west and gold discovery in 1849?", choices: ["California Gold Rush", "Oregon Trail migration", "Alaska Gold Rush", "Klondike Gold Rush"], right_answer: "California Gold Rush" }
],

// medium
[
  { question: "Which treaty ended the Thirty Years' War in 1648?", choices: ["Peace of Westphalia", "Treaty of Utrecht", "Treaty of Versailles", "Treaty of Paris"], right_answer: "Peace of Westphalia" },
  { question: "Who was the first Roman emperor to convert to Christianity?", choices: ["Constantine the Great", "Augustus", "Nero", "Diocletian"], right_answer: "Constantine the Great" },
  { question: "Which dynasty ruled China during the construction of most of the Great Wall?", choices: ["Ming Dynasty", "Qin Dynasty", "Han Dynasty", "Tang Dynasty"], right_answer: "Ming Dynasty" },
  { question: "Which battle in 1815 marked the final defeat of Napoleon Bonaparte?", choices: ["Battle of Waterloo", "Battle of Leipzig", "Battle of Austerlitz", "Battle of Trafalgar"], right_answer: "Battle of Waterloo" },
  { question: "What was the capital city of the Ottoman Empire?", choices: ["Constantinople", "Ankara", "Baghdad", "Damascus"], right_answer: "Constantinople" },
  { question: "Which medieval conflict lasted from 1337 to 1453 between England and France?", choices: ["Hundred Years' War", "War of the Roses", "Thirty Years' War", "Crusades"], right_answer: "Hundred Years' War" },
  { question: "Which Egyptian pharaoh attempted to establish monotheism worshipping Aten?", choices: ["Akhenaten", "Ramses II", "Tutankhamun", "Thutmose III"], right_answer: "Akhenaten" },
  { question: "Who was the first European to reach India by sea?", choices: ["Vasco da Gama", "Ferdinand Magellan", "Bartolomeu Dias", "Christopher Columbus"], right_answer: "Vasco da Gama" },
  { question: "Which empire was defeated at the Battle of Lepanto in 1571?", choices: ["Ottoman Empire", "Spanish Empire", "Mamluk Sultanate", "Mughal Empire"], right_answer: "Ottoman Empire" },
  { question: "What was the primary language of the Byzantine Empire?", choices: ["Greek", "Latin", "Arabic", "Turkish"], right_answer: "Greek" },
  { question: "Who was the first emperor of the Holy Roman Empire in 800 AD?", choices: ["Charlemagne", "Otto I", "Frederick Barbarossa", "Louis the Pious"], right_answer: "Charlemagne" },
  { question: "Which 19th-century British queen’s era was associated with industrial progress and empire expansion?", choices: ["Queen Victoria", "Queen Elizabeth I", "Queen Anne", "Mary I"], right_answer: "Queen Victoria" },
  { question: "What city was the capital of the Aztec Empire?", choices: ["Tenochtitlan", "Cuzco", "Teotihuacan", "Tlaxcala"], right_answer: "Tenochtitlan" },
  { question: "Which Mughal emperor built the Taj Mahal?", choices: ["Shah Jahan", "Akbar", "Aurangzeb", "Babur"], right_answer: "Shah Jahan" },
  { question: "Which country experienced the Meiji Restoration beginning in 1868?", choices: ["Japan", "China", "Korea", "Thailand"], right_answer: "Japan" },
  { question: "Who led the Norman invasion of England in 1066?", choices: ["William the Conqueror", "Harold Godwinson", "Edward the Confessor", "Henry I"], right_answer: "William the Conqueror" },
  { question: "Which empire was known for its advanced road system connecting cities like Persepolis?", choices: ["Persian Empire", "Roman Empire", "Macedonian Empire", "Inca Empire"], right_answer: "Persian Empire" },
  { question: "Which 17th-century English document laid foundations for constitutional monarchy?", choices: ["Bill of Rights 1689", "Petition of Right", "Act of Settlement", "Magna Carta"], right_answer: "Bill of Rights 1689" },
  { question: "Who was the leader of the Bolsheviks during the Russian Revolution of 1917?", choices: ["Vladimir Lenin", "Joseph Stalin", "Leon Trotsky", "Nicholas II"], right_answer: "Vladimir Lenin" },
  { question: "Which empire was ruled by Suleiman the Magnificent?", choices: ["Ottoman Empire", "Mughal Empire", "Byzantine Empire", "Safavid Empire"], right_answer: "Ottoman Empire" },
  { question: "What was the codename for the Allied invasion of Normandy in 1944?", choices: ["Operation Overlord", "Operation Torch", "Operation Barbarossa", "Operation Market Garden"], right_answer: "Operation Overlord" },
  { question: "Which war was ended by the Treaty of Paris in 1783?", choices: ["American Revolutionary War", "Seven Years' War", "War of 1812", "French and Indian War"], right_answer: "American Revolutionary War" },
  { question: "Which civilization is credited with inventing the wheel?", choices: ["Sumerians", "Egyptians", "Greeks", "Romans"], right_answer: "Sumerians" },
  { question: "Which Renaissance artist sculpted 'David' and painted the Sistine Chapel ceiling?", choices: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], right_answer: "Michelangelo" },
  { question: "Which German monk initiated the Protestant Reformation?", choices: ["Martin Luther", "John Calvin", "Ulrich Zwingli", "Jan Hus"], right_answer: "Martin Luther" },
  { question: "Which naval battle in 1588 marked the decline of Spanish naval dominance?", choices: ["Defeat of the Spanish Armada", "Battle of Lepanto", "Battle of Trafalgar", "Battle of Copenhagen"], right_answer: "Defeat of the Spanish Armada" },
  { question: "Who was the first ruler to unite much of India under one empire (Mauryan Empire)?", choices: ["Chandragupta Maurya", "Ashoka", "Harsha", "Akbar"], right_answer: "Chandragupta Maurya" },
  { question: "Which 20th-century agreement created the state of Israel?", choices: ["UN Partition Plan of 1947", "Balfour Declaration", "Sykes-Picot Agreement", "Camp David Accords"], right_answer: "UN Partition Plan of 1947" },
  { question: "Which ancient battle in 480 BC saw 300 Spartans fight to the death?", choices: ["Battle of Thermopylae", "Battle of Marathon", "Battle of Salamis", "Battle of Plataea"], right_answer: "Battle of Thermopylae" },
  { question: "Who was the last Tsar of Russia before the 1917 revolution?", choices: ["Nicholas II", "Alexander III", "Peter the Great", "Ivan IV"], right_answer: "Nicholas II" },
  { question: "Which 20th-century leader launched the Cultural Revolution in China?", choices: ["Mao Zedong", "Chiang Kai-shek", "Sun Yat-sen", "Deng Xiaoping"], right_answer: "Mao Zedong" },
  { question: "Which economic plan helped rebuild Europe after World War II?", choices: ["Marshall Plan", "Truman Doctrine", "Molotov Plan", "Versailles Plan"], right_answer: "Marshall Plan" },
  { question: "Which empire is known for inventing gunpowder?", choices: ["Chinese Empire", "Ottoman Empire", "Mongol Empire", "Roman Empire"], right_answer: "Chinese Empire" },
  { question: "Which U.S. President signed the Civil Rights Act of 1964?", choices: ["Lyndon B. Johnson", "John F. Kennedy", "Dwight D. Eisenhower", "Richard Nixon"], right_answer: "Lyndon B. Johnson" },
  { question: "Who was the founder of the Mongol Empire?", choices: ["Genghis Khan", "Kublai Khan", "Tamerlane", "Ogedei Khan"], right_answer: "Genghis Khan" },
  { question: "Which 19th-century event saw Ireland suffer mass starvation?", choices: ["Great Famine", "Black Death", "Potato Blight", "Irish Uprising"], right_answer: "Great Famine" },
  { question: "Which early Mesopotamian king is famous for his code of laws?", choices: ["Hammurabi", "Nebuchadnezzar II", "Sargon of Akkad", "Gilgamesh"], right_answer: "Hammurabi" },
  { question: "Which medieval war saw the capture of Jerusalem in 1099?", choices: ["First Crusade", "Second Crusade", "Third Crusade", "Children’s Crusade"], right_answer: "First Crusade" },
  { question: "Who was the last emperor of the Western Roman Empire?", choices: ["Romulus Augustulus", "Constantine XI", "Nero", "Hadrian"], right_answer: "Romulus Augustulus" },
  { question: "Which European explorer was the first to see the Pacific Ocean from the Americas?", choices: ["Vasco Núñez de Balboa", "Magellan", "Cortes", "Pizarro"], right_answer: "Vasco Núñez de Balboa" },
  { question: "What was the main religion of the Mughal Empire?", choices: ["Islam", "Hinduism", "Sikhism", "Zoroastrianism"], right_answer: "Islam" },
  { question: "Which 1919 uprising occurred in Egypt demanding independence from British rule?", choices: ["Egyptian Revolution of 1919", "Arab Revolt", "Urabi Revolt", "Sudanese Mahdist War"], right_answer: "Egyptian Revolution of 1919" },
  { question: "Which explorer claimed Australia for Britain in 1770?", choices: ["James Cook", "Abel Tasman", "Francis Drake", "William Dampier"], right_answer: "James Cook" },
  { question: "Which conflict was known as 'The Great War' before World War II?", choices: ["World War I", "Crimean War", "Franco-Prussian War", "Boer War"], right_answer: "World War I" },
  { question: "Who discovered the law of gravity after observing a falling apple?", choices: ["Isaac Newton", "Galileo Galilei", "Johannes Kepler", "Francis Bacon"], right_answer: "Isaac Newton" },
  { question: "Which European power colonized Indonesia?", choices: ["Netherlands", "Portugal", "Spain", "Britain"], right_answer: "Netherlands" },
  { question: "Which African empire was ruled by Mansa Musa?", choices: ["Mali Empire", "Songhai Empire", "Ghana Empire", "Benin Kingdom"], right_answer: "Mali Empire" },
  { question: "Which famous battle in 732 stopped the Muslim advance into Western Europe?", choices: ["Battle of Tours", "Battle of Poitiers", "Battle of Hastings", "Battle of Vienna"], right_answer: "Battle of Tours" },
  { question: "Who was the first emperor of Rome?", choices: ["Augustus", "Julius Caesar", "Tiberius", "Nero"], right_answer: "Augustus" },
  { question: "Which 19th-century conflict unified Germany under Prussian leadership?", choices: ["Franco-Prussian War", "Austro-Prussian War", "Seven Years' War", "Napoleonic Wars"], right_answer: "Franco-Prussian War" },
  { question: "Which U.S. President delivered the Gettysburg Address?", choices: ["Abraham Lincoln", "George Washington", "Theodore Roosevelt", "Ulysses S. Grant"], right_answer: "Abraham Lincoln" },
  { question: "Which ancient Greek historian is known as the 'Father of History'?", choices: ["Herodotus", "Thucydides", "Plutarch", "Aristotle"], right_answer: "Herodotus" },
  { question: "Which event marked the beginning of the French Revolution in 1789?", choices: ["Storming of the Bastille", "Reign of Terror", "Execution of Louis XVI", "Tennis Court Oath"], right_answer: "Storming of the Bastille" },
  { question: "Which emperor divided the Roman Empire into East and West?", choices: ["Diocletian", "Constantine", "Augustus", "Trajan"], right_answer: "Diocletian" },
  { question: "Who was known as 'The Iron Lady' of British politics?", choices: ["Margaret Thatcher", "Theresa May", "Angela Merkel", "Indira Gandhi"], right_answer: "Margaret Thatcher" },
  { question: "Which French leader crowned himself emperor in 1804?", choices: ["Napoleon Bonaparte", "Louis XIV", "Charlemagne", "Louis XVI"], right_answer: "Napoleon Bonaparte" },
  { question: "Which scientist proposed the heliocentric model of the universe?", choices: ["Copernicus", "Ptolemy", "Kepler", "Galileo"], right_answer: "Copernicus" },
  { question: "Which 19th-century movement aimed to end slavery?", choices: ["Abolitionist movement", "Temperance movement", "Labor movement", "Civil Rights movement"], right_answer: "Abolitionist movement" },
  { question: "Who was the first emperor of the Qin Dynasty in China?", choices: ["Qin Shi Huang", "Han Wudi", "Tang Taizong", "Sun Yat-sen"], right_answer: "Qin Shi Huang" },
  { question: "Which treaty ended World War I in 1919?", choices: ["Treaty of Versailles", "Treaty of Trianon", "Treaty of Brest-Litovsk", "Treaty of Saint-Germain"], right_answer: "Treaty of Versailles" },
  { question: "Which civilization developed the concept of zero?", choices: ["Maya", "Indian", "Greek", "Chinese"], right_answer: "Indian" },
  { question: "Who was the first female ruler of ancient Egypt to take the title of pharaoh?", choices: ["Hatshepsut", "Cleopatra VII", "Nefertiti", "Sobekneferu"], right_answer: "Hatshepsut" },
  { question: "Which document in 1917 promised Jewish homeland support in Palestine?", choices: ["Balfour Declaration", "Sykes-Picot Agreement", "Treaty of Sevres", "Camp David Accords"], right_answer: "Balfour Declaration" },
  { question: "Which battle in 331 BC secured Alexander the Great’s victory over Persia?", choices: ["Battle of Gaugamela", "Battle of Issus", "Battle of Granicus", "Battle of Hydaspes"], right_answer: "Battle of Gaugamela" },
  { question: "Which philosopher taught Alexander the Great?", choices: ["Aristotle", "Socrates", "Plato", "Pythagoras"], right_answer: "Aristotle" },
  { question: "Which 17th-century scientist improved the telescope and supported heliocentrism?", choices: ["Galileo Galilei", "Johannes Kepler", "Tycho Brahe", "Isaac Newton"], right_answer: "Galileo Galilei" },
  { question: "Which major medieval pandemic killed nearly one-third of Europe’s population?", choices: ["Black Death", "Spanish Flu", "Plague of Justinian", "Typhus"], right_answer: "Black Death" },
  { question: "Which leader of the Soviet Union started reforms known as perestroika and glasnost?", choices: ["Mikhail Gorbachev", "Leonid Brezhnev", "Joseph Stalin", "Nikita Khrushchev"], right_answer: "Mikhail Gorbachev" },
  { question: "Which event in 1773 involved American colonists protesting British taxes on tea?", choices: ["Boston Tea Party", "Boston Massacre", "Intolerable Acts", "Lexington Battle"], right_answer: "Boston Tea Party" },
  { question: "Which country fought the Boer Wars against the British Empire?", choices: ["South Africa", "Sudan", "Egypt", "Kenya"], right_answer: "South Africa" },
  { question: "Which 18th-century intellectual movement emphasized reason and science?", choices: ["The Enlightenment", "The Renaissance", "Romanticism", "The Reformation"], right_answer: "The Enlightenment" },
  { question: "Which Spanish conquistador defeated the Inca Empire?", choices: ["Francisco Pizarro", "Hernán Cortés", "Pedro de Alvarado", "Diego de Almagro"], right_answer: "Francisco Pizarro" },
  { question: "Which early American document established a weak federal government before the Constitution?", choices: ["Articles of Confederation", "Bill of Rights", "Declaration of Independence", "Federalist Papers"], right_answer: "Articles of Confederation" },
  { question: "Which ancient people invented democracy?", choices: ["Athenians", "Romans", "Egyptians", "Persians"], right_answer: "Athenians" },
  { question: "Which 20th-century conflict was fought between North and South Korea?", choices: ["Korean War", "Vietnam War", "Sino-Japanese War", "Cold War"], right_answer: "Korean War" },
  { question: "Which Italian city was the birthplace of the Renaissance?", choices: ["Florence", "Venice", "Rome", "Milan"], right_answer: "Florence" },
  { question: "Which explorer’s crew completed the first circumnavigation of the globe?", choices: ["Ferdinand Magellan", "James Cook", "Vasco da Gama", "Francis Drake"], right_answer: "Ferdinand Magellan" },
  { question: "Who wrote 'The Communist Manifesto'?", choices: ["Karl Marx", "Friedrich Engels", "Vladimir Lenin", "Joseph Stalin"], right_answer: "Karl Marx" },
{ question: "Which treaty ended the Thirty Years' War in 1648?", choices: ["Peace of Westphalia", "Treaty of Utrecht", "Treaty of Versailles", "Treaty of Paris"], right_answer: "Peace of Westphalia" },
  { question: "Who was the first Roman emperor to convert to Christianity?", choices: ["Constantine the Great", "Augustus", "Nero", "Diocletian"], right_answer: "Constantine the Great" },
  { question: "Which dynasty ruled China during the construction of most of the Great Wall seen today?", choices: ["Ming Dynasty", "Qin Dynasty", "Han Dynasty", "Tang Dynasty"], right_answer: "Ming Dynasty" },
  { question: "Which battle in 1815 marked the final defeat of Napoleon Bonaparte?", choices: ["Battle of Waterloo", "Battle of Leipzig", "Battle of Austerlitz", "Battle of Trafalgar"], right_answer: "Battle of Waterloo" },
  { question: "What city served as the capital of the Ottoman Empire for centuries?", choices: ["Constantinople", "Ankara", "Baghdad", "Cairo"], right_answer: "Constantinople" },
  { question: "Which conflict lasted from 1337 to 1453 between England and France?", choices: ["Hundred Years' War", "War of the Roses", "Thirty Years' War", "Napoleonic Wars"], right_answer: "Hundred Years' War" },
  { question: "Which Egyptian pharaoh attempted to establish worship of the Aten as a single god?", choices: ["Akhenaten", "Ramses II", "Tutankhamun", "Thutmose III"], right_answer: "Akhenaten" },
  { question: "Who was the first European to reach India by a sea route around Africa?", choices: ["Vasco da Gama", "Ferdinand Magellan", "Bartolomeu Dias", "Christopher Columbus"], right_answer: "Vasco da Gama" },
  { question: "Which naval battle in 1571 checked Ottoman naval power in the Mediterranean?", choices: ["Battle of Lepanto", "Battle of Actium", "Battle of Salamis", "Battle of Trafalgar"], right_answer: "Battle of Lepanto" },
  { question: "What language became dominant in the later Byzantine Empire?", choices: ["Greek", "Latin", "Aramaic", "Coptic"], right_answer: "Greek" },
  { question: "Who was crowned emperor of the Romans on Christmas Day in 800 AD?", choices: ["Charlemagne", "Louis the Pious", "Otto I", "Charles Martel"], right_answer: "Charlemagne" },
  { question: "Which British monarch’s reign is associated with industrial expansion and the British Empire?", choices: ["Queen Victoria", "Elizabeth I", "George III", "Henry VIII"], right_answer: "Queen Victoria" },
  { question: "What was the capital city of the Aztec Empire at the time of Spanish contact?", choices: ["Tenochtitlan", "Texcoco", "Tlaxcala", "Tula"], right_answer: "Tenochtitlan" },
  { question: "Which Mughal emperor commissioned the Taj Mahal?", choices: ["Shah Jahan", "Akbar", "Aurangzeb", "Humayun"], right_answer: "Shah Jahan" },
  { question: "Which political change restored imperial rule and modernized Japan starting in 1868?", choices: ["Meiji Restoration", "Taisho Democracy", "Boxer Rebellion", "Sino-Japanese War"], right_answer: "Meiji Restoration" },
  { question: "Who invaded England and won at the Battle of Hastings in 1066?", choices: ["William the Conqueror", "Harold Godwinson", "Edward the Confessor", "Canute"], right_answer: "William the Conqueror" },
  { question: "Which ancient empire built an extensive royal road system connecting its territories?", choices: ["Achaemenid (Persian) Empire", "Roman Empire", "Mauryan Empire", "Ottoman Empire"], right_answer: "Achaemenid (Persian) Empire" },
  { question: "Which English document of 1689 limited the powers of the monarch and laid constitutional foundations?", choices: ["Bill of Rights (1689)", "Magna Carta", "English Civil Code", "Act of Union"], right_answer: "Bill of Rights (1689)" },
  { question: "Who led the Bolshevik (October) Revolution in Russia in 1917?", choices: ["Vladimir Lenin", "Leon Trotsky", "Joseph Stalin", "Nicholas II"], right_answer: "Vladimir Lenin" },
  { question: "Which Ottoman ruler is famed for legal and cultural reforms and expansion in the 16th century?", choices: ["Suleiman the Magnificent", "Mehmed II", "Selim I", "Abdulhamid II"], right_answer: "Suleiman the Magnificent" },
  { question: "What was the codename for the Allied invasion of Normandy in June 1944?", choices: ["Operation Overlord", "Operation Torch", "Operation Market Garden", "Operation Dragoon"], right_answer: "Operation Overlord" },
  { question: "Which treaty formally ended the American Revolutionary War in 1783?", choices: ["Treaty of Paris (1783)", "Treaty of Versailles (1783)", "Treaty of Ghent", "Treaty of Utrecht"], right_answer: "Treaty of Paris (1783)" },
  { question: "Which ancient Sumerian innovation had a major impact on transport and technology?", choices: ["The wheel", "Paper", "Gunpowder", "Compass"], right_answer: "The wheel" },
  { question: "Which sculptor and painter is famous for the Sistine Chapel ceiling and the marble 'David'?", choices: ["Michelangelo", "Donatello", "Leonardo da Vinci", "Raphael"], right_answer: "Michelangelo" },
  { question: "Who famously challenged the Catholic Church and began the Protestant Reformation in 1517?", choices: ["Martin Luther", "John Calvin", "Henry VIII", "Ulrich Zwingli"], right_answer: "Martin Luther" },
  { question: "What event in 1588 marked a blow to Spanish naval supremacy?", choices: ["Defeat of the Spanish Armada by England", "Battle of Lepanto", "Sack of Antwerp", "Battle of Gravelines"], right_answer: "Defeat of the Spanish Armada by England" },
  { question: "Who founded the Mauryan Empire and unified much of India in the 4th century BCE?", choices: ["Chandragupta Maurya", "Ashoka", "Bindusara", "Harsha"], right_answer: "Chandragupta Maurya" },
  { question: "Which UN resolution in 1947 proposed partition of Palestine and creation of separate states?", choices: ["UN Partition Plan (Resolution 181)", "Balfour Declaration", "Sykes-Picot Agreement", "Treaty of Lausanne"], right_answer: "UN Partition Plan (Resolution 181)" },
  { question: "Which classical battle in 480 BCE featured a famous stand by Spartan forces?", choices: ["Battle of Thermopylae", "Battle of Marathon", "Battle of Salamis", "Battle of Plataea"], right_answer: "Battle of Thermopylae" },
  { question: "Who was the last tsar of Russia, overthrown in 1917?", choices: ["Nicholas II", "Alexander III", "Nicholas I", "Michael II"], right_answer: "Nicholas II" },
  { question: "Which Chinese leader launched the Cultural Revolution in 1966?", choices: ["Mao Zedong", "Zhou Enlai", "Deng Xiaoping", "Chiang Kai-shek"], right_answer: "Mao Zedong" },
  { question: "Which U.S.-sponsored plan provided economic aid to rebuild Western Europe after WWII?", choices: ["Marshall Plan", "Truman Doctrine", "Molotov Plan", "Bretton Woods Plan"], right_answer: "Marshall Plan" },
  { question: "Which civilization is credited with early invention and use of gunpowder?", choices: ["Chinese civilizations", "Arab world", "Byzantine Empire", "Mongols"], right_answer: "Chinese civilizations" },
  { question: "Which U.S. president signed the Civil Rights Act into law in 1964?", choices: ["Lyndon B. Johnson", "John F. Kennedy", "Dwight D. Eisenhower", "Richard Nixon"], right_answer: "Lyndon B. Johnson" },
],

// hard
[
  { question: "Which treaty in 843 divided the Carolingian Empire among the grandsons of Charlemagne?", choices: ["Treaty of Verdun", "Treaty of Westphalia", "Treaty of Paris", "Treaty of Tordesillas"], right_answer: "Treaty of Verdun" },
  { question: "Who was the Byzantine general known as 'The Last of the Romans'?", choices: ["Belisarius", "Narses", "Heraclius", "Basil II"], right_answer: "Belisarius" },
  { question: "Which 14th-century English revolt was led by Wat Tyler?", choices: ["Peasants' Revolt (1381)", "Pilgrimage of Grace", "Monmouth Rebellion", "Jack Cade’s Rebellion"], right_answer: "Peasants' Revolt (1381)" },
  { question: "Which Frankish king was crowned Holy Roman Emperor in 962 AD?", choices: ["Otto I", "Henry the Fowler", "Charlemagne", "Frederick Barbarossa"], right_answer: "Otto I" },
  { question: "Who was the ruler of Mali during its golden age and famous pilgrimage to Mecca?", choices: ["Mansa Musa", "Sundiata Keita", "Mansa Abu Bakr II", "Askia Muhammad"], right_answer: "Mansa Musa" },
  { question: "Which 17th-century war saw the destruction of Magdeburg and reshaped the German states?", choices: ["Thirty Years’ War", "Seven Years’ War", "War of Spanish Succession", "Hundred Years’ War"], right_answer: "Thirty Years’ War" },
  { question: "Which empire’s capital was Ctesiphon?", choices: ["Sassanian Empire", "Babylonian Empire", "Assyrian Empire", "Seleucid Empire"], right_answer: "Sassanian Empire" },
  { question: "Which event in 1453 marked the end of the Byzantine Empire?", choices: ["Fall of Constantinople", "Battle of Kosovo", "Fourth Crusade", "Battle of Manzikert"], right_answer: "Fall of Constantinople" },
  { question: "Who was the longest-reigning emperor in Byzantine history?", choices: ["Basil II", "Justinian I", "Constantine VII", "Heraclius"], right_answer: "Basil II" },
  { question: "Which Japanese clan established the Kamakura shogunate in 1192?", choices: ["Minamoto clan", "Taira clan", "Fujiwara clan", "Hojo clan"], right_answer: "Minamoto clan" },
  { question: "Which medieval philosopher reconciled Aristotelian philosophy with Christian theology?", choices: ["Thomas Aquinas", "William of Ockham", "Peter Abelard", "Duns Scotus"], right_answer: "Thomas Aquinas" },
  { question: "Which Persian ruler invaded Greece, leading to the battles of Thermopylae and Salamis?", choices: ["Xerxes I", "Darius I", "Cyrus the Great", "Artaxerxes I"], right_answer: "Xerxes I" },
  { question: "Who was the first Caliph of the Abbasid dynasty?", choices: ["Al-Saffah", "Harun al-Rashid", "Al-Mansur", "Al-Ma'mun"], right_answer: "Al-Saffah" },
  { question: "Which Mongol ruler conquered the Song dynasty, completing the conquest of China?", choices: ["Kublai Khan", "Genghis Khan", "Ogedei Khan", "Tamerlane"], right_answer: "Kublai Khan" },
  { question: "Which war (1618–1648) was fought largely within the Holy Roman Empire over religion and politics?", choices: ["Thirty Years' War", "Hundred Years' War", "War of the Roses", "Dutch Revolt"], right_answer: "Thirty Years' War" },
  { question: "Who succeeded Alexander the Great as ruler of the largest part of his empire (the Seleucid Empire)?", choices: ["Seleucus I Nicator", "Ptolemy I Soter", "Antigonus I", "Cassander"], right_answer: "Seleucus I Nicator" },
  { question: "Which pope initiated the First Crusade in 1095?", choices: ["Pope Urban II", "Pope Gregory VII", "Pope Innocent III", "Pope Leo IX"], right_answer: "Pope Urban II" },
  { question: "Which 16th-century empire’s fall was marked by the Battle of Chaldiran (1514)?", choices: ["Safavid Empire", "Ottoman Empire", "Mamluk Sultanate", "Timurid Empire"], right_answer: "Safavid Empire" },
  { question: "Which Chinese admiral led the great maritime expeditions under the Ming dynasty?", choices: ["Zheng He", "Kangxi", "Hongwu", "Yongle"], right_answer: "Zheng He" },
  { question: "Which medieval battle in 1071 saw the Byzantine army crushed by the Seljuk Turks?", choices: ["Battle of Manzikert", "Battle of Hattin", "Battle of Tours", "Battle of Hastings"], right_answer: "Battle of Manzikert" },
  { question: "Who was the first emperor of unified Germany in 1871?", choices: ["Wilhelm I", "Otto von Bismarck", "Frederick III", "Wilhelm II"], right_answer: "Wilhelm I" },
  { question: "Which ancient city-state fought Rome in the Punic Wars?", choices: ["Carthage", "Sparta", "Corinth", "Ephesus"], right_answer: "Carthage" },
  { question: "Who wrote 'The Prince', a treatise on political power?", choices: ["Niccolò Machiavelli", "Thomas More", "Erasmus", "Francis Bacon"], right_answer: "Niccolò Machiavelli" },
  { question: "Which 18th-century conflict is sometimes considered the first 'world war'?", choices: ["Seven Years' War", "War of Spanish Succession", "Napoleonic Wars", "American Revolutionary War"], right_answer: "Seven Years' War" },
  { question: "Who was the first Roman emperor to persecute Christians?", choices: ["Nero", "Domitian", "Diocletian", "Caligula"], right_answer: "Nero" },
  { question: "Which ancient ruler built the city of Persepolis?", choices: ["Darius I", "Cyrus the Great", "Xerxes I", "Artaxerxes I"], right_answer: "Darius I" },
  { question: "Which 15th-century Chinese dynasty replaced the Mongol Yuan dynasty?", choices: ["Ming Dynasty", "Qing Dynasty", "Tang Dynasty", "Han Dynasty"], right_answer: "Ming Dynasty" },
  { question: "Which medieval kingdom was ruled by Alfred the Great?", choices: ["Wessex", "Mercia", "Northumbria", "East Anglia"], right_answer: "Wessex" },
  { question: "Which treaty in 1494 divided the newly discovered lands outside Europe between Spain and Portugal?", choices: ["Treaty of Tordesillas", "Treaty of Madrid", "Treaty of Zaragoza", "Treaty of Alcáçovas"], right_answer: "Treaty of Tordesillas" },
  { question: "Which Muslim scholar wrote 'The Canon of Medicine', a foundational medical text?", choices: ["Avicenna (Ibn Sina)", "Al-Razi", "Al-Farabi", "Ibn Rushd"], right_answer: "Avicenna (Ibn Sina)" },
  { question: "Which battle in 1571 saw the Holy League defeat the Ottoman fleet?", choices: ["Battle of Lepanto", "Battle of Navarino", "Battle of Preveza", "Battle of Actium"], right_answer: "Battle of Lepanto" },
  { question: "Which general led Carthage during the Second Punic War?", choices: ["Hannibal Barca", "Hasdrubal", "Mago Barca", "Hanno"], right_answer: "Hannibal Barca" },
  { question: "Who was the founder of the Achaemenid Persian Empire?", choices: ["Cyrus the Great", "Darius I", "Cambyses II", "Xerxes I"], right_answer: "Cyrus the Great" },
  { question: "Which 19th-century event in China was led by Hong Xiuquan?", choices: ["Taiping Rebellion", "Boxer Rebellion", "Opium War", "White Lotus Rebellion"], right_answer: "Taiping Rebellion" },
  { question: "Which 14th-century Italian writer wrote 'The Divine Comedy'?", choices: ["Dante Alighieri", "Petrarch", "Boccaccio", "Machiavelli"], right_answer: "Dante Alighieri" },
  { question: "Which 20th-century operation was Germany’s invasion of the Soviet Union?", choices: ["Operation Barbarossa", "Operation Overlord", "Operation Sea Lion", "Operation Torch"], right_answer: "Operation Barbarossa" },
  { question: "Which Roman general defeated Hannibal at the Battle of Zama?", choices: ["Scipio Africanus", "Fabius Maximus", "Pompey", "Marius"], right_answer: "Scipio Africanus" },
  { question: "Which Frankish ruler defeated the Moors at the Battle of Tours in 732?", choices: ["Charles Martel", "Pepin the Short", "Charlemagne", "Clovis I"], right_answer: "Charles Martel" },
  { question: "Which 16th-century reformer established Calvinism?", choices: ["John Calvin", "Martin Luther", "Ulrich Zwingli", "Thomas Cranmer"], right_answer: "John Calvin" },
  { question: "Which early Islamic dynasty moved the capital to Damascus?", choices: ["Umayyad Dynasty", "Abbasid Dynasty", "Fatimid Dynasty", "Rashidun Caliphate"], right_answer: "Umayyad Dynasty" },
  { question: "Which Byzantine emperor recaptured much of the former Western Roman Empire?", choices: ["Justinian I", "Heraclius", "Basil II", "Constantine VII"], right_answer: "Justinian I" },
  { question: "Who discovered the Rosetta Stone?", choices: ["French soldiers under Napoleon", "British archaeologists", "Ottoman scholars", "Egyptian priests"], right_answer: "French soldiers under Napoleon" },
  { question: "Which 13th-century Mongol invasion devastated much of Eastern Europe?", choices: ["Invasion of the Rus (1237–1240)", "Sack of Baghdad", "Siege of Beijing", "Battle of Ain Jalut"], right_answer: "Invasion of the Rus (1237–1240)" },
  { question: "Which 16th-century scientist was burned at the stake for heresy in Rome?", choices: ["Giordano Bruno", "Galileo Galilei", "Copernicus", "Kepler"], right_answer: "Giordano Bruno" },
  { question: "Which empire was known as the 'Land of the Four Quarters'?", choices: ["Inca Empire", "Maya Empire", "Aztec Empire", "Moche Empire"], right_answer: "Inca Empire" },
  { question: "Which leader united the Mongol tribes in 1206?", choices: ["Genghis Khan", "Kublai Khan", "Tamerlane", "Ogedei Khan"], right_answer: "Genghis Khan" },
  { question: "Which 17th-century conflict between Parliament and monarchy reshaped England?", choices: ["English Civil War", "Glorious Revolution", "War of the Roses", "Jacobite Rising"], right_answer: "English Civil War" },
  { question: "Which 19th-century treaty opened Japan to Western trade?", choices: ["Treaty of Kanagawa", "Treaty of Nanjing", "Treaty of Shimonoseki", "Treaty of Portsmouth"], right_answer: "Treaty of Kanagawa" },
  { question: "Which 18th-century uprising in Haiti led to the first Black republic?", choices: ["Haitian Revolution", "Maroon Wars", "Zulu Rebellion", "Boxer Rebellion"], right_answer: "Haitian Revolution" },
  { question: "Which naval battle in 1805 secured British dominance at sea?", choices: ["Battle of Trafalgar", "Battle of Copenhagen", "Battle of the Nile", "Battle of Camperdown"], right_answer: "Battle of Trafalgar" },
  { question: "Which 19th-century conflict saw the fall of the Tokugawa shogunate?", choices: ["Boshin War", "Satsuma Rebellion", "Meiji Restoration", "First Sino-Japanese War"], right_answer: "Boshin War" },
  { question: "Which ancient city was destroyed by a volcanic eruption in 79 AD?", choices: ["Pompeii", "Carthage", "Alexandria", "Ephesus"], right_answer: "Pompeii" },
  { question: "Which ancient Mesopotamian ruler built the Hanging Gardens of Babylon?", choices: ["Nebuchadnezzar II", "Hammurabi", "Sargon of Akkad", "Ashurbanipal"], right_answer: "Nebuchadnezzar II" },
  { question: "Which 11th-century Turkish dynasty ruled Persia and parts of Anatolia?", choices: ["Seljuk Empire", "Ottoman Empire", "Timurid Empire", "Khwarezmian Empire"], right_answer: "Seljuk Empire" },
  { question: "Which empire was defeated by Timur (Tamerlane) at the Battle of Ankara in 1402?", choices: ["Ottoman Empire", "Mamluk Sultanate", "Delhi Sultanate", "Golden Horde"], right_answer: "Ottoman Empire" },
  { question: "Which 17th-century scientist formulated the laws of planetary motion?", choices: ["Johannes Kepler", "Galileo Galilei", "Isaac Newton", "Copernicus"], right_answer: "Johannes Kepler" },
  { question: "Which medieval order of knights was dissolved by Philip IV of France in 1307?", choices: ["Knights Templar", "Teutonic Order", "Knights Hospitaller", "Order of the Garter"], right_answer: "Knights Templar" },
  { question: "Which 20th-century leader launched the Great Leap Forward in China?", choices: ["Mao Zedong", "Deng Xiaoping", "Chiang Kai-shek", "Zhou Enlai"], right_answer: "Mao Zedong" },
  { question: "Which French general became Emperor after the Revolution and later exiled to Elba?", choices: ["Napoleon Bonaparte", "Louis XVIII", "Robespierre", "Talleyrand"], right_answer: "Napoleon Bonaparte" },
  { question: "Which Egyptian queen was the last active ruler of the Ptolemaic dynasty?", choices: ["Cleopatra VII", "Nefertiti", "Hatshepsut", "Arsinoe II"], right_answer: "Cleopatra VII" },
  { question: "Which ancient war was fought between Athens and Sparta (431–404 BCE)?", choices: ["Peloponnesian War", "Persian Wars", "Samian War", "Corinthian War"], right_answer: "Peloponnesian War" },
  { question: "Which English charter, signed in 1215, limited royal power?", choices: ["Magna Carta", "Bill of Rights", "Petition of Right", "Provisions of Oxford"], right_answer: "Magna Carta" },
  { question: "Which civilization used quipus (knotted strings) for record-keeping?", choices: ["Inca Empire", "Maya Empire", "Aztec Empire", "Olmec Civilization"], right_answer: "Inca Empire" },
  { question: "Which 20th-century leader implemented the 'Final Solution'?", choices: ["Adolf Hitler", "Heinrich Himmler", "Joseph Goebbels", "Hermann Göring"], right_answer: "Adolf Hitler" },
  { question: "Which 19th-century European revolution began with protests in Paris in 1848?", choices: ["Revolutions of 1848", "French Revolution", "Paris Commune", "July Revolution"], right_answer: "Revolutions of 1848" },
  { question: "Which 18th-century Scottish economist wrote 'The Wealth of Nations'?", choices: ["Adam Smith", "David Ricardo", "Thomas Malthus", "John Locke"], right_answer: "Adam Smith" },
  { question: "Which 20th-century war lasted from 1955 to 1975 and involved U.S. intervention?", choices: ["Vietnam War", "Korean War", "Gulf War", "Cold War"], right_answer: "Vietnam War" },
  { question: "Which ancient civilization constructed Machu Picchu?", choices: ["Inca Civilization", "Maya Civilization", "Aztec Civilization", "Moche Civilization"], right_answer: "Inca Civilization" },
  { question: "Which 16th-century event split Christianity into Catholic and Protestant branches?", choices: ["Protestant Reformation", "Council of Trent", "Great Schism", "Avignon Papacy"], right_answer: "Protestant Reformation" },
  { question: "Which African kingdom traded gold and salt across the Sahara and built Timbuktu?", choices: ["Mali Empire", "Ghana Empire", "Songhai Empire", "Benin Kingdom"], right_answer: "Mali Empire" },
  { question: "Which Cold War crisis in 1962 nearly led to nuclear war?", choices: ["Cuban Missile Crisis", "Berlin Blockade", "Bay of Pigs", "Korean War"], right_answer: "Cuban Missile Crisis" },
  { question: "Which 20th-century movement in India was led by Mahatma Gandhi?", choices: ["Non-Cooperation Movement", "Boxer Rebellion", "Taiping Rebellion", "Indian Mutiny"], right_answer: "Non-Cooperation Movement" },
  { question: "Which 13th-century conflict expelled the Moors from Spain?", choices: ["Reconquista", "Crusades", "Napoleonic Wars", "War of Spanish Succession"], right_answer: "Reconquista" },
  { question: "Which treaty in 843 divided the Carolingian Empire among Charlemagne's grandsons?", choices: ["Treaty of Verdun", "Treaty of Meerssen", "Treaty of Ribemont", "Treaty of Coulaines"], right_answer: "Treaty of Verdun" },
  { question: "Which Byzantine general is often called 'the Last of the Romans' for his campaigns under Justinian?", choices: ["Belisarius", "Narses", "Belisarios", "Germanus"], right_answer: "Belisarius" },
  { question: "Which 14th-century English uprising was led by Wat Tyler?", choices: ["Peasants' Revolt (1381)", "Jack Cade's Rebellion", "Pilgrimage of Grace", "Cornish Rebellion"], right_answer: "Peasants' Revolt (1381)" },
  { question: "Which ruler was crowned emperor in 962, laying foundations for the Holy Roman Empire?", choices: ["Otto I", "Henry I", "Charlemagne", "Frederick I"], right_answer: "Otto I" },
  { question: "Which West African ruler made a famous pilgrimage to Mecca around 1324 and displayed immense wealth?", choices: ["Mansa Musa", "Sundiata Keita", "Mansa Sulayman", "Askia the Great"], right_answer: "Mansa Musa" },
  { question: "Which city served as the capital of the Sassanian Empire?", choices: ["Ctesiphon", "Persepolis", "Susa", "Ecbatana"], right_answer: "Ctesiphon" },
  { question: "Which 1453 event ended the Byzantine Empire?", choices: ["Fall of Constantinople", "Sack of Constantinople (1204)", "Battle of Manzikert", "Siege of Nicaea"], right_answer: "Fall of Constantinople" },
  { question: "Which Byzantine emperor reigned longest and consolidated imperial power, known as 'the Bulgar-Slayer'?", choices: ["Basil II", "Justinian I", "Heraclius", "Leo VI"], right_answer: "Basil II" },
  { question: "Which Japanese clan established the Kamakura shogunate in 1192?", choices: ["Minamoto clan", "Taira clan", "Fujiwara clan", "Hojo clan"], right_answer: "Minamoto clan" },
  { question: "Which scholastic philosopher synthesized Aristotelian thought with Christian theology in the 13th century?", choices: ["Thomas Aquinas", "Albertus Magnus", "Duns Scotus", "John Duns"], right_answer: "Thomas Aquinas" },
  { question: "Which Achaemenid king launched the construction of Persepolis?", choices: ["Darius I", "Cyrus the Great", "Xerxes I", "Cambyses II"], right_answer: "Darius I" },
  { question: "Who was the first Abbasid caliph who established the new dynasty in 750 CE?", choices: ["Al-Saffah", "Al-Mansur", "Harun al-Rashid", "Al-Ma'mun"], right_answer: "Al-Saffah" },
  { question: "Which Mongol ruler completed the conquest of the Song dynasty and established the Yuan dynasty in China?", choices: ["Kublai Khan", "Ogedei Khan", "Hulagu Khan", "Batu Khan"], right_answer: "Kublai Khan" },
  { question: "Which decisive 1071 battle led to Byzantine losses in Anatolia against the Seljuks?", choices: ["Battle of Manzikert", "Battle of Dorylaeum", "Battle of Kleidion", "Battle of Yarmouk"], right_answer: "Battle of Manzikert" },
  { question: "Who was crowned first Kaiser (German Emperor) in 1871?", choices: ["Wilhelm I", "Otto von Bismarck", "Frederick William IV", "Wilhelm II"], right_answer: "Wilhelm I" },
  { question: "Which Carthaginian general famously crossed the Alps to invade Italy during the Second Punic War?", choices: ["Hannibal Barca", "Hamilcar Barca", "Hasdrubal Barca", "Mago Barca"], right_answer: "Hannibal Barca" },
  { question: "Which Hellenistic ruler founded the Seleucid Empire after Alexander's death?", choices: ["Seleucus I Nicator", "Ptolemy I Soter", "Antigonus I Monophthalmus", "Lysimachus"], right_answer: "Seleucus I Nicator" },
  { question: "Which pope called for the First Crusade at the Council of Clermont in 1095?", choices: ["Pope Urban II", "Pope Gregory VII", "Pope Innocent III", "Pope Paschal II"], right_answer: "Pope Urban II" },
  { question: "Which 1514 battle was a major defeat for the Safavid dynasty against the Ottomans?", choices: ["Battle of Chaldiran", "Battle of Ankara", "Battle of Khotyn", "Battle of al-Qadisiyyah"], right_answer: "Battle of Chaldiran" },
  { question: "Which Ming-era admiral commanded the treasure voyages across the Indian Ocean in the early 15th century?", choices: ["Zheng He", "Yongle", "Zhu Yuanzhang", "Admiral Yi Sun-sin"], right_answer: "Zheng He" },
  { question: "Which English monarch’s policies and murder in 1170 triggered long conflict with the Church?", choices: ["Thomas Becket was murdered (triggered conflict with Henry II)", "King John", "Henry II", "Stephen"], right_answer: "Thomas Becket was murdered (triggered conflict with Henry II)" },
  { question: "Which Roman emperor was the first to adopt Christianity as a favored religion and convene Nicaea?", choices: ["Constantine the Great", "Theodosius I", "Constantine II", "Licinius"], right_answer: "Constantine the Great" },
  { question: "Which medieval Islamic scholar is famous for 'The Canon of Medicine'?", choices: ["Avicenna (Ibn Sina)", "Al-Razi (Rhazes)", "Al-Farabi", "Ibn al-Nafis"], right_answer: "Avicenna (Ibn Sina)" },
  { question: "Which 14th-century Italian poet wrote 'The Divine Comedy'?", choices: ["Dante Alighieri", "Francesco Petrarch", "Boccaccio", "Guido Cavalcanti"], right_answer: "Dante Alighieri" },
  { question: "Which 20th-century operation was Nazi Germany’s 1941 invasion of the Soviet Union?", choices: ["Operation Barbarossa", "Operation Sea Lion", "Operation Typhoon", "Operation Blue"], right_answer: "Operation Barbarossa" },
  { question: "Which Roman general defeated Hannibal at Zama in 202 BCE?", choices: ["Scipio Africanus", "Fabius Maximus", "Cato the Elder", "Publius Cornelius"], right_answer: "Scipio Africanus" },
  { question: "Which Frankish leader halted the Umayyad advance at Tours in 732?", choices: ["Charles Martel", "Pepin the Short", "Charlemagne", "Clovis I"], right_answer: "Charles Martel" },
  { question: "Which theological movement was founded by John Calvin in Geneva?", choices: ["Calvinism", "Lutheranism", "Anglicanism", "Anabaptism"], right_answer: "Calvinism" },
  { question: "Which dynasty moved the Islamic caliphal capital to Damascus?", choices: ["Umayyad Dynasty", "Abbasid Dynasty", "Fatimid Dynasty", "Ayyubid Dynasty"], right_answer: "Umayyad Dynasty" },
  { question: "Which Byzantine emperor sought to reconquer the Western Roman territories in the 6th century?", choices: ["Justinian I", "Heraclius", "Leo I", "Maurice"], right_answer: "Justinian I" },
  { question: "Who discovered the Rosetta Stone during Napoleon’s Egyptian campaign?", choices: ["French troops under Napoleon (Pierre-François Bouchard found it)", "British archaeologists", "Egyptian antiquarians", "Ottoman officials"], right_answer: "French troops under Napoleon (Pierre-François Bouchard found it)" },
  { question: "Which 13th-century invasion by Mongols devastated the Rus' principalities?", choices: ["Mongol invasion of Rus' (1237–1240)", "Mongol invasion of Poland", "Golden Horde raids of Hungary", "Mongol sack of Kiev (1240)"], right_answer: "Mongol invasion of Rus' (1237–1240)" },
  { question: "Which Italian philosopher was executed in 1600 for his cosmological views?", choices: ["Giordano Bruno", "Galileo Galilei", "Tommaso Campanella", "Machiavelli"], right_answer: "Giordano Bruno" },
  { question: "Which Andean empire is known as Tawantinsuyu or 'Land of the Four Quarters'?", choices: ["Inca Empire", "Moche Empire", "Chimu Empire", "Wari Empire"], right_answer: "Inca Empire" },
  { question: "Which 13th-century leader unified the Mongol tribes and took the title 'Genghis Khan'?", choices: ["Temüjin (Genghis Khan)", "Kublai Khan", "Ogedei Khan", "Börte"], right_answer: "Temüjin (Genghis Khan)" },
  { question: "Which conflict (1642–1651) reshaped the English monarchy and led to a brief republic?", choices: ["English Civil War", "Glorious Revolution", "Jacobite Rebellion", "Wars of the Roses"], right_answer: "English Civil War" },
  { question: "Which treaty in 1854 opened Japan to American trade after Commodore Perry’s expedition?", choices: ["Treaty of Kanagawa", "Treaty of Nanking", "Treaty of Shimonoseki", "Treaty of Portsmouth"], right_answer: "Treaty of Kanagawa" },
  { question: "Which revolution resulted in Haiti becoming the first independent black republic (1804)?", choices: ["Haitian Revolution", "Saint-Domingue Slave Revolt", "Toussaint Louverture's Rebellion", "Voodoo Uprising"], right_answer: "Haitian Revolution" },
  { question: "Which naval engagement in 1805 destroyed the combined Franco-Spanish fleet and confirmed British sea dominance?", choices: ["Battle of Trafalgar", "Battle of the Nile", "Battle of Copenhagen", "Battle of Camperdown"], right_answer: "Battle of Trafalgar" },
  { question: "Which internal Japanese conflict (1868–1869) led to the end of the Tokugawa shogunate?", choices: ["Boshin War", "Satsuma Rebellion", "Shimabara Rebellion", "Meiji Restoration conflicts"], right_answer: "Boshin War" },
  { question: "Which Mesopotamian king is traditionally associated with the construction of the Hanging Gardens of Babylon?", choices: ["Nebuchadnezzar II", "Hammurabi", "Sargon of Akkad", "Ashurbanipal"], right_answer: "Nebuchadnezzar II" },
  { question: "Which medieval Islamic dynasty ruled from Isfahan and fought the Ottomans for control of Persia?", choices: ["Safavid Empire", "Samanid Empire", "Seljuk Empire", "Ghazanid Dynasty"], right_answer: "Safavid Empire" },
  { question: "Which conqueror defeated the Ottomans at the Battle of Ankara in 1402 and temporarily halted their expansion?", choices: ["Timur (Tamerlane)", "Babur", "Khalil Sultan", "Bayezid I"], right_answer: "Timur (Tamerlane)" },
  { question: "Which astronomer formulated the three laws of planetary motion in the early 17th century?", choices: ["Johannes Kepler", "Tycho Brahe", "Galileo Galilei", "Nicolaus Copernicus"], right_answer: "Johannes Kepler" },
  { question: "Which medieval military order was suppressed by Philip IV of France in 1307?", choices: ["Knights Templar", "Knights Hospitaller", "Teutonic Knights", "Order of Saint Lazarus"], right_answer: "Knights Templar" },
  { question: "Which 20th-century Chinese campaign (1958–1961) aimed to rapidly industrialize and collectivize but caused famine?", choices: ["Great Leap Forward", "Cultural Revolution", "Land Reform", "Four Modernizations"], right_answer: "Great Leap Forward" },
  { question: "Which French leader declared himself First Consul then Emperor after the Revolution and fought the Napoleonic Wars?", choices: ["Napoleon Bonaparte", "Louis XVIII", "Napoleon III", "Robespierre"], right_answer: "Napoleon Bonaparte" },
  { question: "Which Ptolemaic ruler was the last sovereign of the Hellenistic kingdom of Egypt?", choices: ["Cleopatra VII", "Ptolemy XIII", "Arsinoe II", "Berenice IV"], right_answer: "Cleopatra VII" },
  { question: "Which war (431–404 BCE) between Athens and Sparta reshaped classical Greece?", choices: ["Peloponnesian War", "Greco-Persian Wars", "Social War", "Corinthian War"], right_answer: "Peloponnesian War" },
  { question: "Which ancient charter, sealed in 1215, limited the English king’s arbitrary power?", choices: ["Magna Carta", "Provisions of Oxford", "Treaty of Wallingford", "Statute of Westminster"], right_answer: "Magna Carta" },
  { question: "Which Inca record-keeping device used knotted strings instead of written script?", choices: ["Quipu (khipu)", "Nahuatl codex", "Pictograph slate", "Glyph tablet"], right_answer: "Quipu (khipu)" },
  { question: "Which Nazi leader orchestrated the Holocaust and served as Führer of Germany from 1934 to 1945?", choices: ["Adolf Hitler", "Heinrich Himmler", "Hermann Göring", "Joseph Goebbels"], right_answer: "Adolf Hitler" },
  { question: "Which intellectual wrote 'The Wealth of Nations' in 1776 and is often called the father of modern economics?", choices: ["Adam Smith", "David Hume", "John Stuart Mill", "Thomas Hobbes"], right_answer: "Adam Smith" },
  { question: "Which 19th-century conflict in China (1850–1864) sought to overthrow the Qing dynasty and set up a 'Heavenly Kingdom'?", choices: ["Taiping Rebellion", "Boxer Rebellion", "Nian Rebellion", "White Lotus Rebellion"], right_answer: "Taiping Rebellion" },
  { question: "Which European power established a long-lasting colonial presence in Indonesia (the Dutch East Indies)?", choices: ["Netherlands", "Portugal", "Spain", "Britain"], right_answer: "Netherlands" },
  { question: "Which medieval Persian polymath made significant advances in algebra and wrote 'The Book of Algebra and Almucabala'?", choices: ["Al-Khwarizmi", "Al-Farabi", "Ibn Sina", "Al-Biruni"], right_answer: "Al-Khwarizmi" },
  { question: "Which 20th-century crisis in October 1962 brought the U.S. and USSR close to nuclear war?", choices: ["Cuban Missile Crisis", "Berlin Crisis", "Suez Crisis", "U-2 Incident"], right_answer: "Cuban Missile Crisis" },
  { question: "Which 19th-century conflict unified Italy and featured figures like Garibaldi and Cavour?", choices: ["Italian Unification (Risorgimento)", "Franco-Prussian War", "Revolutions of 1848", "Austro-Italian War"], right_answer: "Italian Unification (Risorgimento)" },
  { question: "Which English naval commander circumnavigated the globe and was killed in the Philippines in 1587 (later knighted posthumously)?", choices: ["Francis Drake", "Walter Raleigh", "John Hawkins", "Thomas Cavendish"], right_answer: "Francis Drake" },
  { question: "Which ancient Near Eastern law code is famous for its early comprehensive legal prescriptions and punishments?", choices: ["Code of Hammurabi", "Code of Ur-Nammu", "Hittite Laws", "Laws of Eshnunna"], right_answer: "Code of Hammurabi" },
  { question: "Which 17th-century Dutch painter is known for 'The Night Watch' and mastery of chiaroscuro?", choices: ["Rembrandt van Rijn", "Johannes Vermeer", "Frans Hals", "Jan Steen"], right_answer: "Rembrandt van Rijn" },
  { question: "Which 20th-century agreement (1920) partitioned the Ottoman Middle East into mandates controlled by European powers?", choices: ["Sykes–Picot Agreement", "Balfour Declaration", "Treaty of Sèvres", "Lausanne Treaty"], right_answer: "Sykes–Picot Agreement" },
  { question: "Which Russian ruler westernized Russia and founded St. Petersburg in the early 18th century?", choices: ["Peter the Great", "Catherine the Great", "Ivan the Terrible", "Nicholas I"], right_answer: "Peter the Great" },
  { question: "Which 19th-century political ideology emphasized class struggle and was co-authored in 1848 by Marx and Engels?", choices: ["Communism (The Communist Manifesto)", "Liberalism", "Conservatism", "Social Democracy"], right_answer: "Communism (The Communist Manifesto)" },
  { question: "Which English king established the Tudor dynasty after winning the Battle of Bosworth Field in 1485?", choices: ["Henry VII", "Richard III", "Henry VI", "Edward IV"], right_answer: "Henry VII" },
  { question: "Which 18th-century conflict between Britain and France extended across Europe, North America, Africa and Asia (1756–1763)?", choices: ["Seven Years' War", "War of the Austrian Succession", "Seven Weeks' War", "War of Jenkins' Ear"], right_answer: "Seven Years' War" },
  { question: "Which Viking leader is associated with founding the Duchy of Normandy?", choices: ["Rollo", "Leif Erikson", "Harald Bluetooth", "Eric Bloodaxe"], right_answer: "Rollo" },
  { question: "Which 16th-century English monarch initiated the English Reformation and founded the Church of England?", choices: ["Henry VIII", "Edward VI", "Mary I", "Elizabeth I"], right_answer: "Henry VIII" },
  { question: "Which ancient Chinese dynasty produced the first extensive use of bronze and large-scale urban centers (c.1600–1046 BCE)?", choices: ["Shang Dynasty", "Xia Dynasty", "Zhou Dynasty", "Qin Dynasty"], right_answer: "Shang Dynasty" },
  { question: "Which medieval Persian poet wrote the epic 'Shahnameh' (Book of Kings)?", choices: ["Ferdowsi", "Rumi", "Hafez", "Omar Khayyam"], right_answer: "Ferdowsi" },
  { question: "Which 20th-century conference in 1945 set up the postwar United Nations organization?", choices: ["Yalta Conference (preceded UN founding) / United Nations Conference on International Organization (San Francisco, 1945)", "Potsdam Conference", "Tehran Conference", "Atlantic Conference"], right_answer: "United Nations Conference on International Organization (San Francisco, 1945)" },
  { question: "Which Spanish expedition conquered the Aztec Empire in 1521?", choices: ["Hernán Cortés's conquest", "Francisco Pizarro's expedition", "Hernando de Soto's expedition", "Pedro Álvares Cabral's voyage"], right_answer: "Hernán Cortés's conquest" },
  { question: "Which African kingdom on the Niger River was famed for scholastic centers at Timbuktu during the 14th–16th centuries?", choices: ["Mali Empire", "Songhai Empire", "Ghana Empire", "Kanem-Bornu"], right_answer: "Mali Empire" },
  { question: "Which 19th-century British politician orchestrated the Reform Acts that expanded the parliamentary franchise?", choices: ["Earl Grey / Lord John Russell era reforms (e.g., Reform Act 1832)", "Benjamin Disraeli", "William Gladstone", "Robert Peel"], right_answer: "Earl Grey / Lord John Russell era reforms (e.g., Reform Act 1832)" },
  { question: "Which ancient Anatolian empire was destroyed by the Sea Peoples and later replaced by Neo-Assyrian power?", choices: ["Hittite Empire", "Luwian Kingdom", "Phrygian Kingdom", "Urartu"], right_answer: "Hittite Empire" },
  { question: "Which Ottoman sultan conquered Constantinople in 1453?", choices: ["Mehmed II (Mehmed the Conqueror)", "Suleiman the Magnificent", "Bayezid II", "Selim I"], right_answer: "Mehmed II (Mehmed the Conqueror)" },
  { question: "Which 18th-century Prussian king modernized the army and expanded Prussian territory (the 'Soldier King')?", choices: ["Frederick the Great (Frederick II)", "Frederick William I", "Frederick William III", "Wilhelm I"], right_answer: "Frederick the Great (Frederick II)" },
  { question: "Which medieval Indian ruler converted to Buddhism and promoted nonviolence after Kalinga (c.3rd century BCE)?", choices: ["Ashoka the Great", "Chandragupta Maurya", "Harsha", "Samudragupta"], right_answer: "Ashoka the Great" },
  { question: "Which 20th-century treaty (1920) dismantled the Ottoman Empire and created modern Turkey after WWI?", choices: ["Treaty of Sèvres (later superseded by Treaty of Lausanne)", "Treaty of Versailles", "Treaty of Trianon", "Treaty of Saint-Germain"], right_answer: "Treaty of Sèvres (later superseded by Treaty of Lausanne)" },
  { question: "Which medieval Chinese invention helped naval navigation and later greatly aided exploration?", choices: ["Magnetic compass", "Gunpowder", "Movable type", "Paper money"], right_answer: "Magnetic compass" },
  { question: "Which Byzantine emperor reorganized the empire’s legal code into the Corpus Juris Civilis?", choices: ["Justinian I", "Heraclius", "Leo III", "Basil I"], right_answer: "Justinian I" },
  { question: "Which English philosopher is best known for 'Leviathan' and social contract theory in the 17th century?", choices: ["Thomas Hobbes", "John Locke", "Baruch Spinoza", "Richard Hooker"], right_answer: "Thomas Hobbes" },
  { question: "Which 20th-century colonial conflict led to the creation of Pakistan in 1947?", choices: ["Indian independence and partition (1947)", "Indian Rebellion of 1857", "Third Anglo-Afghan War", "Anglo-Sikh Wars"], right_answer: "Indian independence and partition (1947)" },
  { question: "Which medieval European intellectual movement focused on revival of classical texts and human potential in the 14th–16th centuries?", choices: ["Renaissance", "Enlightenment", "Scholasticism", "Romanticism"], right_answer: "Renaissance" },
  { question: "Which 18th-century military leader and statesman unified much of the German states under Prussia, known as the 'Iron Chancellor'?", choices: ["Otto von Bismarck", "Kaiser Wilhelm I", "Frederick III", "Helmuth von Moltke"], right_answer: "Otto von Bismarck" },
  { question: "Which 20th-century conflict (1919–1921) involved the Greco-Turkish War after WWI and shaped modern Turkish borders?", choices: ["Greco-Turkish War (part of Turkish War of Independence)", "Balkan Wars", "Italo-Turkish War", "Russian Civil War"], right_answer: "Greco-Turkish War (part of Turkish War of Independence)" },
  { question: "Which ancient Indian text is a major epic that includes the Bhagavad Gita?", choices: ["Mahabharata", "Ramayana", "Puranas", "Vedas"], right_answer: "Mahabharata" },
  { question: "Which medieval Welsh hero led resistance against English conquest in the 13th century (Llywelyn's era)?", choices: ["Llywelyn ap Gruffudd (Llywelyn the Last)", "Owain Glyndŵr", "Gwynedd ap Hywel", "Gruffydd ap Llywelyn"], right_answer: "Llywelyn ap Gruffudd (Llywelyn the Last)" },
  { question: "Which treaty in 1648 ended major European religious wars and established state sovereignty principles?", choices: ["Peace of Westphalia", "Treaty of Utrecht", "Treaty of Tordesillas", "Treaty of Paris"], right_answer: "Peace of Westphalia" },
  { question: "Which 13th-century Italian explorer and merchant wrote detailed accounts of Asia after visiting the Mongol court?", choices: ["Marco Polo", "Ibn Battuta", "William of Rubruck", "Niccolò da Conti"], right_answer: "Marco Polo" },
  { question: "Which medieval Islamic scholar made foundational contributions to optics and the scientific method in 'Book of Optics'?", choices: ["Ibn al-Haytham (Alhazen)", "Al-Kindi", "Al-Farabi", "Ibn Sina"], right_answer: "Ibn al-Haytham (Alhazen)" },
]
]





const programmingQuestions = [
// Easy
[
{ question: "What does HTML stand for?", choices: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], right_answer: "Hyper Text Markup Language" },
{ question: "Which symbol is used for single-line comments in JavaScript?", choices: ["//", "#", "/*", "--"], right_answer: "//" },
{ question: "What does CSS stand for?", choices: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"], right_answer: "Cascading Style Sheets" },
{ question: "Which data type represents true or false values?", choices: ["Boolean", "String", "Integer", "Float"], right_answer: "Boolean" },
{ question: "What is the correct file extension for Python files?", choices: [".py", ".pt", ".pyt", ".python"], right_answer: ".py" },
{ question: "Which loop repeats a block of code while a condition is true?", choices: ["while loop", "for loop", "if loop", "repeat loop"], right_answer: "while loop" },
{ question: "What does API stand for?", choices: ["Application Programming Interface", "Advanced Programming Interface", "Application Program Integration", "Automated Programming Interface"], right_answer: "Application Programming Interface" },
{ question: "Which language is primarily used for web page structure?", choices: ["HTML", "Python", "Java", "C++"], right_answer: "HTML" },
{ question: "What symbol is used to access object properties in JavaScript?", choices: [".", "->", "::", "#"], right_answer: "." },
{ question: "Which keyword declares a variable in JavaScript?", choices: ["var", "variable", "v", "let"], right_answer: "var" },
{ question: "What does URL stand for?", choices: ["Uniform Resource Locator", "Universal Resource Link", "Uniform Reference Locator", "Universal Reference Link"], right_answer: "Uniform Resource Locator" },
{ question: "Which company developed JavaScript?", choices: ["Netscape", "Microsoft", "Google", "Apple"], right_answer: "Netscape" },
{ question: "What is the main purpose of CSS?", choices: ["Styling web pages", "Creating database connections", "Writing server logic", "Managing user authentication"], right_answer: "Styling web pages" },
{ question: "Which tag creates a hyperlink in HTML?", choices: ["<a>", "<link>", "<href>", "<hyper>"], right_answer: "<a>" },
{ question: "What does IDE stand for?", choices: ["Integrated Development Environment", "International Development Engine", "Integrated Design Environment", "Internet Development Editor"], right_answer: "Integrated Development Environment" },
{ question: "Which symbol represents the OR operator in most programming languages?", choices: ["||", "&&", "!", "=="], right_answer: "||" },
{ question: "What is the correct way to write 'Hello World' in Python?", choices: ["print('Hello World')", "console.log('Hello World')", "System.out.println('Hello World')", "echo 'Hello World'"], right_answer: "print('Hello World')" },
{ question: "Which data structure follows FIFO (First In First Out)?", choices: ["Queue", "Stack", "Array", "Tree"], right_answer: "Queue" },
{ question: "What does SQL stand for?", choices: ["Structured Query Language", "Simple Question Language", "Structured Question Logic", "Standard Query Logic"], right_answer: "Structured Query Language" },
{ question: "Which language is known as the 'language of the web'?", choices: ["JavaScript", "Python", "Java", "C#"], right_answer: "JavaScript" },
{ question: "What is Git used for?", choices: ["Version control", "Database management", "Web design", "Game development"], right_answer: "Version control" },
{ question: "Which tag is used to include JavaScript in HTML?", choices: ["<script>", "<javascript>", "<js>", "<code>"], right_answer: "<script>" },
{ question: "What does RAM stand for?", choices: ["Random Access Memory", "Read Access Memory", "Random Available Memory", "Read Available Memory"], right_answer: "Random Access Memory" },
{ question: "Which operator checks if two values are equal in JavaScript?", choices: ["==", "=", "===", "!="], right_answer: "==" },
{ question: "What is the purpose of a function?", choices: ["To perform a specific task", "To store data", "To style elements", "To create variables"], right_answer: "To perform a specific task" },
{ question: "Which symbol starts a CSS selector?", choices: [".", "#", "*", "@"], right_answer: "." },
{ question: "What does CPU stand for?", choices: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Computer Program Unit"], right_answer: "Central Processing Unit" },
{ question: "Which method adds an element to the end of an array in JavaScript?", choices: ["push()", "pop()", "add()", "append()"], right_answer: "push()" },
{ question: "What is the default port for HTTP?", choices: ["80", "443", "8080", "21"], right_answer: "80" },
{ question: "Which language is used for Android app development?", choices: ["Java", "Python", "C#", "Swift"], right_answer: "Java" },
{ question: "What does JSON stand for?", choices: ["JavaScript Object Notation", "Java Standard Object Notation", "JavaScript Online Notation", "Java System Object Notation"], right_answer: "JavaScript Object Notation" },
{ question: "Which tag creates a paragraph in HTML?", choices: ["<p>", "<para>", "<paragraph>", "<text>"], right_answer: "<p>" },
{ question: "What is the result of 5 + '5' in JavaScript?", choices: ["'55'", "10", "Error", "55"], right_answer: "'55'" },
{ question: "Which database is known as a NoSQL database?", choices: ["MongoDB", "MySQL", "PostgreSQL", "SQLite"], right_answer: "MongoDB" },
{ question: "What does DOM stand for?", choices: ["Document Object Model", "Data Object Model", "Document Online Model", "Data Online Model"], right_answer: "Document Object Model" },
{ question: "Which symbol is used for multiplication in programming?", choices: ["*", "x", "×", "."], right_answer: "*" },
{ question: "What is the correct way to declare a function in JavaScript?", choices: ["function myFunction()", "def myFunction()", "function: myFunction()", "func myFunction()"], right_answer: "function myFunction()" },
{ question: "Which property changes text color in CSS?", choices: ["color", "text-color", "font-color", "color-text"], right_answer: "color" },
{ question: "What does HTTP stand for?", choices: ["HyperText Transfer Protocol", "HighTech Transfer Protocol", "HyperText Transmission Protocol", "HighTech Transmission Protocol"], right_answer: "HyperText Transfer Protocol" },
{ question: "Which method removes the last element from an array?", choices: ["pop()", "push()", "remove()", "delete()"], right_answer: "pop()" },
{ question: "What is the purpose of the 'if' statement?", choices: ["To make decisions in code", "To create loops", "To define functions", "To declare variables"], right_answer: "To make decisions in code" },
{ question: "Which tag creates an ordered list in HTML?", choices: ["<ol>", "<ul>", "<list>", "<li>"], right_answer: "<ol>" },
{ question: "What is the correct syntax for a CSS comment?", choices: ["/* comment */", "// comment", "<!-- comment -->", "# comment"], right_answer: "/* comment */" },
{ question: "Which operator increases a variable by 1?", choices: ["++", "+1", "+=1", "**"], right_answer: "++" },
{ question: "What does VPN stand for?", choices: ["Virtual Private Network", "Virtual Public Network", "Verified Private Network", "Verified Public Network"], right_answer: "Virtual Private Network" },
{ question: "Which method converts a string to uppercase in JavaScript?", choices: ["toUpperCase()", "upperCase()", "toUpper()", "convertUpper()"], right_answer: "toUpperCase()" },
{ question: "What is the main purpose of a database?", choices: ["To store and organize data", "To create user interfaces", "To style web pages", "To write algorithms"], right_answer: "To store and organize data" },
{ question: "Which tag inserts an image in HTML?", choices: ["<img>", "<image>", "<pic>", "<picture>"], right_answer: "<img>" },
{ question: "What does UI stand for?", choices: ["User Interface", "User Integration", "Universal Interface", "Universal Integration"], right_answer: "User Interface" },
{ question: "Which symbol represents the AND operator?", choices: ["&&", "||", "!", "&"], right_answer: "&&" },
{ question: "What is the correct way to create a variable in Python?", choices: ["x = 5", "var x = 5", "let x = 5", "variable x = 5"], right_answer: "x = 5" },
{ question: "Which property sets element width in CSS?", choices: ["width", "size", "w", "length"], right_answer: "width" },
{ question: "What does UX stand for?", choices: ["User Experience", "User Extension", "Universal Experience", "Universal Extension"], right_answer: "User Experience" },
{ question: "Which method finds an element by ID in JavaScript?", choices: ["getElementById()", "findElementById()", "getElement()", "findElement()"], right_answer: "getElementById()" },
{ question: "What is the purpose of the 'return' statement?", choices: ["To return a value from a function", "To stop the program", "To create a loop", "To declare a variable"], right_answer: "To return a value from a function" },
{ question: "Which tag defines a table row in HTML?", choices: ["<tr>", "<td>", "<table>", "<row>"], right_answer: "<tr>" },
{ question: "What does CLI stand for?", choices: ["Command Line Interface", "Computer Line Interface", "Command Language Interface", "Computer Language Interface"], right_answer: "Command Line Interface" },
{ question: "Which method rounds a number to the nearest integer?", choices: ["Math.round()", "Math.floor()", "Math.ceil()", "Math.int()"], right_answer: "Math.round()" },
{ question: "What is the default port for HTTPS?", choices: ["443", "80", "8080", "8443"], right_answer: "443" },
{ question: "Which language is used for iOS app development?", choices: ["Swift", "Java", "Kotlin", "C#"], right_answer: "Swift" },
{ question: "What does OOP stand for?", choices: ["Object-Oriented Programming", "Object-Optimized Programming", "Online Object Programming", "Optimized Object Programming"], right_answer: "Object-Oriented Programming" },
{ question: "Which tag creates a button in HTML?", choices: ["<button>", "<btn>", "<click>", "<input type='button'>"], right_answer: "<button>" },
{ question: "What is the result of typeof null in JavaScript?", choices: ["object", "null", "undefined", "string"], right_answer: "object" },
{ question: "Which database uses SQL as its primary language?", choices: ["MySQL", "MongoDB", "Redis", "Cassandra"], right_answer: "MySQL" },
{ question: "What does CSS float property do?", choices: ["Positions elements side by side", "Makes text italic", "Changes text color", "Adds shadows"], right_answer: "Positions elements side by side" },
{ question: "Which method converts a string to a number?", choices: ["parseInt()", "toNumber()", "convertNumber()", "stringToNumber()"], right_answer: "parseInt()" },
{ question: "What is the purpose of 'else' statement?", choices: ["Executes when 'if' condition is false", "Creates a loop", "Defines a function", "Declares a variable"], right_answer: "Executes when 'if' condition is false" },
{ question: "Which tag defines important text in HTML?", choices: ["<strong>", "<important>", "<bold>", "<b>"], right_answer: "<strong>" },
{ question: "What does RGB stand for in CSS?", choices: ["Red Green Blue", "Red Gray Black", "RGB Color Model", "Rich Graphic Background"], right_answer: "Red Green Blue" },
{ question: "Which operator checks strict equality in JavaScript?", choices: ["===", "==", "=", "!=="], right_answer: "===" },
{ question: "What is the correct way to write a for loop in JavaScript?", choices: ["for (i = 0; i < 5; i++)", "for i = 0 to 5", "for (i < 5; i++)", "loop (i = 0; i < 5; i++)"], right_answer: "for (i = 0; i < 5; i++)" },
{ question: "Which property changes font size in CSS?", choices: ["font-size", "text-size", "size", "font-style"], right_answer: "font-size" },
{ question: "What does AJAX stand for?", choices: ["Asynchronous JavaScript and XML", "Advanced JavaScript and XML", "Asynchronous Java and XML", "Advanced Java and XML"], right_answer: "Asynchronous JavaScript and XML" },
{ question: "Which method returns the length of a string?", choices: [".length", ".size()", ".count()", ".length()"], right_answer: ".length" },
{ question: "What is the purpose of 'break' statement?", choices: ["Exits a loop or switch", "Stops the program", "Creates a function", "Declares a variable"], right_answer: "Exits a loop or switch" },
{ question: "Which tag creates a dropdown list in HTML?", choices: ["<select>", "<dropdown>", "<list>", "<option>"], right_answer: "<select>" },
{ question: "What does CDN stand for?", choices: ["Content Delivery Network", "Content Distribution Network", "Computer Delivery Network", "Computer Distribution Network"], right_answer: "Content Delivery Network" },
{ question: "Which method adds elements to the beginning of an array?", choices: ["unshift()", "shift()", "push()", "addFirst()"], right_answer: "unshift()" },
{ question: "What is the correct way to write a comment in HTML?", choices: ["<!-- comment -->", "// comment", "/* comment */", "# comment"], right_answer: "<!-- comment -->" },
{ question: "Which property adds space inside an element in CSS?", choices: ["padding", "margin", "spacing", "inner-space"], right_answer: "padding" },
{ question: "What does SQL SELECT statement do?", choices: ["Retrieves data from database", "Deletes data", "Updates data", "Inserts data"], right_answer: "Retrieves data from database" },
{ question: "Which method removes whitespace from string ends?", choices: ["trim()", "strip()", "clean()", "removeSpace()"], right_answer: "trim()" },
{ question: "What is the purpose of 'continue' statement?", choices: ["Skips to next iteration of loop", "Exits the loop", "Stops the program", "Creates a function"], right_answer: "Skips to next iteration of loop" },
{ question: "Which tag creates a line break in HTML?", choices: ["<br>", "<lb>", "<break>", "<newline>"], right_answer: "<br>" },
{ question: "What does MVC stand for?", choices: ["Model View Controller", "Model View Component", "Main View Controller", "Main View Component"], right_answer: "Model View Controller" },
{ question: "Which method sorts an array in JavaScript?", choices: ["sort()", "order()", "arrange()", "sorted()"], right_answer: "sort()" },
{ question: "What is the correct way to check if a variable exists in JavaScript?", choices: ["if (typeof variable !== 'undefined')", "if (variable.exists)", "if (exists(variable))", "if (variable !== null)"], right_answer: "if (typeof variable !== 'undefined')" },
{ question: "Which property makes text bold in CSS?", choices: ["font-weight", "text-weight", "bold", "font-style"], right_answer: "font-weight" },
{ question: "What does PHP stand for?", choices: ["PHP: Hypertext Preprocessor", "Personal Home Page", "Programming Hypertext Processor", "Public Home Page"], right_answer: "PHP: Hypertext Preprocessor" },
{ question: "Which method joins array elements into a string?", choices: ["join()", "concat()", "combine()", "merge()"], right_answer: "join()" },
{ question: "What is the purpose of 'this' keyword in JavaScript?", choices: ["Refers to current object", "Creates a new object", "Refers to parent object", "Declares a variable"], right_answer: "Refers to current object" },
{ question: "Which tag defines a form in HTML?", choices: ["<form>", "<input>", "<fieldset>", "<submit>"], right_answer: "<form>" },
{ question: "What does XML stand for?", choices: ["eXtensible Markup Language", "Example Markup Language", "Extended Markup Language", "Xtra Modern Language"], right_answer: "eXtensible Markup Language" },
{ question: "Which method returns a random number between 0 and 1?", choices: ["Math.random()", "random()", "Math.rnd()", "random(0,1)"], right_answer: "Math.random()" },
{ question: "What is the purpose of 'const' in JavaScript?", choices: ["Declares a constant variable", "Creates a function", "Defines a class", "Imports a module"], right_answer: "Declares a constant variable" },
{ question: "Which property adds space outside an element in CSS?", choices: ["margin", "padding", "spacing", "outer-space"], right_answer: "margin" },
{ question: "What does CRUD stand for in database operations?", choices: ["Create Read Update Delete", "Create Retrieve Update Delete", "Create Read Upload Delete", "Create Retrieve Upload Delete"], right_answer: "Create Read Update Delete" },
{ question: "Which method converts an object to JSON string?", choices: ["JSON.stringify()", "JSON.parse()", "object.toJSON()", "stringify()"], right_answer: "JSON.stringify()" },
{ question: "What is the purpose of 'typeof' operator?", choices: ["Returns the data type of a variable", "Creates a new type", "Checks if variable exists", "Converts between types"], right_answer: "Returns the data type of a variable" },
{ question: "Which tag defines a header cell in HTML table?", choices: ["<th>", "<td>", "<tr>", "<header>"], right_answer: "<th>" },
{ question: "What does SDK stand for?", choices: ["Software Development Kit", "System Development Kit", "Software Design Kit", "System Design Kit"], right_answer: "Software Development Kit" },
{ question: "Which method reverses an array?", choices: ["reverse()", "flip()", "invert()", "backwards()"], right_answer: "reverse()" },
{ question: "What is the correct way to write a while loop in Python?", choices: ["while condition:", "while (condition)", "while {condition}", "while condition;"], right_answer: "while condition:" },
{ question: "Which property changes background color in CSS?", choices: ["background-color", "bgcolor", "color-background", "background"], right_answer: "background-color" },
{ question: "What does FTP stand for?", choices: ["File Transfer Protocol", "File Transmission Protocol", "File Transport Protocol", "File Translation Protocol"], right_answer: "File Transfer Protocol" },
{ question: "Which method converts JSON string to JavaScript object?", choices: ["JSON.parse()", "JSON.stringify()", "object.parse()", "parseJSON()"], right_answer: "JSON.parse()" },
{ question: "What is the purpose of 'new' keyword?", choices: ["Creates a new object instance", "Declares a new variable", "Creates a new function", "Imports new module"], right_answer: "Creates a new object instance" },
{ question: "Which tag defines emphasized text in HTML?", choices: ["<em>", "<i>", "<emphasis>", "<italic>"], right_answer: "<em>" }
],
// Medium
[
{ question: "Which data structure uses LIFO (Last In First Out) principle?", choices: ["Stack", "Queue", "Array", "Linked List"], right_answer: "Stack" },
{ question: "What is the time complexity of binary search?", choices: ["O(log n)", "O(n)", "O(n log n)", "O(1)"], right_answer: "O(log n)" },
{ question: "Which programming paradigm focuses on objects and classes?", choices: ["Object-Oriented Programming", "Functional Programming", "Procedural Programming", "Logical Programming"], right_answer: "Object-Oriented Programming" },
{ question: "What does the '=== operator' do in JavaScript?", choices: ["Strict equality comparison", "Type conversion then comparison", "Assignment", "Logical AND"], right_answer: "Strict equality comparison" },
{ question: "Which method is used to handle asynchronous operations in JavaScript?", choices: ["Promises", "Synchronous functions", "While loops", "Switch statements"], right_answer: "Promises" },
{ question: "What is recursion in programming?", choices: ["A function that calls itself", "A loop that never ends", "A type of variable", "A database query"], right_answer: "A function that calls itself" },
{ question: "Which sorting algorithm has worst-case time complexity O(n²)?", choices: ["Bubble Sort", "Merge Sort", "Quick Sort", "Heap Sort"], right_answer: "Bubble Sort" },
{ question: "What is a constructor in OOP?", choices: ["A special method that initializes objects", "A function that destroys objects", "A variable that holds class names", "A type of loop"], right_answer: "A special method that initializes objects" },
{ question: "Which CSS property is used for responsive design?", choices: ["@media queries", "font-size", "color", "margin"], right_answer: "@media queries" },
{ question: "What is the purpose of 'git merge' command?", choices: ["Combine branch changes into current branch", "Create a new branch", "Delete a branch", "Stage files for commit"], right_answer: "Combine branch changes into current branch" },
{ question: "Which data type is immutable in Python?", choices: ["Tuple", "List", "Dictionary", "Set"], right_answer: "Tuple" },
{ question: "What is method overriding in OOP?", choices: ["Redefining a parent class method in child class", "Creating multiple methods with same name", "Hiding method implementation", "Deleting a method from class"], right_answer: "Redefining a parent class method in child class" },
{ question: "Which HTTP status code means 'Not Found'?", choices: ["404", "200", "500", "302"], right_answer: "404" },
{ question: "What is a closure in JavaScript?", choices: ["A function with access to its outer scope", "A way to close browser tabs", "A type of loop", "A database connection"], right_answer: "A function with access to its outer scope" },
{ question: "Which algorithm is used for shortest path finding?", choices: ["Dijkstra's Algorithm", "Binary Search", "Bubble Sort", "Quick Sort"], right_answer: "Dijkstra's Algorithm" },
{ question: "What is the purpose of 'virtual' keyword in C++?", choices: ["Enable polymorphism", "Create variables", "Define constants", "Import libraries"], right_answer: "Enable polymorphism" },
{ question: "Which database normalization form eliminates transitive dependencies?", choices: ["Third Normal Form (3NF)", "First Normal Form (1NF)", "Second Normal Form (2NF)", "Boyce-Codd Normal Form (BCNF)"], right_answer: "Third Normal Form (3NF)" },
{ question: "What is the difference between 'let' and 'var' in JavaScript?", choices: ["let has block scope, var has function scope", "let is for numbers, var for strings", "let is older syntax", "No difference"], right_answer: "let has block scope, var has function scope" },
{ question: "Which data structure has O(1) average time complexity for insert and delete?", choices: ["Hash Table", "Linked List", "Array", "Binary Tree"], right_answer: "Hash Table" },
{ question: "What is the purpose of 'finally' block in exception handling?", choices: ["Code that always executes", "Handles specific exceptions", "Throws exceptions", "Defines custom exceptions"], right_answer: "Code that always executes" },
{ question: "Which principle suggests 'a class should have only one reason to change'?", choices: ["Single Responsibility Principle", "Open/Closed Principle", "Liskov Substitution", "Interface Segregation"], right_answer: "Single Responsibility Principle" },
{ question: "What is the output of 'console.log(0.1 + 0.2 === 0.3)' in JavaScript?", choices: ["false", "true", "undefined", "Error"], right_answer: "false" },
{ question: "Which pattern is used to create objects without specifying exact class?", choices: ["Factory Pattern", "Singleton Pattern", "Observer Pattern", "MVC Pattern"], right_answer: "Factory Pattern" },
{ question: "What is the time complexity of accessing an element in an array by index?", choices: ["O(1)", "O(n)", "O(log n)", "O(n²)"], right_answer: "O(1)" },
{ question: "Which keyword is used for inheritance in Java?", choices: ["extends", "implements", "inherits", "super"], right_answer: "extends" },
{ question: "What is the purpose of 'use strict' in JavaScript?", choices: ["Enables strict mode", "Imports strict library", "Defines strict variables", "Creates strict functions"], right_answer: "Enables strict mode" },
{ question: "Which algorithm uses divide and conquer strategy?", choices: ["Merge Sort", "Bubble Sort", "Selection Sort", "Insertion Sort"], right_answer: "Merge Sort" },
{ question: "What is polymorphism in OOP?", choices: ["Same interface, different implementations", "Data hiding", "Inheriting properties", "Creating objects"], right_answer: "Same interface, different implementations" },
{ question: "Which HTTP method is idempotent?", choices: ["GET", "POST", "PATCH", "DELETE"], right_answer: "GET" },
{ question: "What is a primary key in database?", choices: ["Unique identifier for table records", "Foreign key reference", "Index for sorting", "Backup key"], right_answer: "Unique identifier for table records" },
{ question: "Which method converts callback-based code to promises?", choices: ["util.promisify()", "callback.toPromise()", "Promise.convert()", "async.callback()"], right_answer: "util.promisify()" },
{ question: "What is the purpose of 'super()' in Java constructor?", choices: ["Calls parent class constructor", "Calls child class constructor", "Creates super class", "Defines super variables"], right_answer: "Calls parent class constructor" },
{ question: "Which data structure is best for implementing LRU cache?", choices: ["Linked HashMap", "Array", "Stack", "Queue"], right_answer: "Linked HashMap" },
{ question: "What is the difference between '==' and '===' in JavaScript?", choices: ["=== checks value and type, == does type conversion", "== checks value and type, === does type conversion", "No difference", "== is for numbers, === for strings"], right_answer: "=== checks value and type, == does type conversion" },
{ question: "Which design pattern ensures only one instance of a class?", choices: ["Singleton", "Factory", "Observer", "Builder"], right_answer: "Singleton" },
{ question: "What is the time complexity of quicksort in average case?", choices: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], right_answer: "O(n log n)" },
{ question: "Which keyword defines a constant in ES6 JavaScript?", choices: ["const", "let", "var", "static"], right_answer: "const" },
{ question: "What is the purpose of 'index' in database?", choices: ["Improve query performance", "Store backup data", "Create tables", "Define relationships"], right_answer: "Improve query performance" },
{ question: "Which method creates a new array with transformed elements?", choices: ["map()", "filter()", "reduce()", "forEach()"], right_answer: "map()" },
{ question: "What is encapsulation in OOP?", choices: ["Bundling data with methods", "Creating multiple classes", "Inheriting properties", "Polymorphism"], right_answer: "Bundling data with methods" },
{ question: "Which HTTP status code indicates successful creation?", choices: ["201", "200", "404", "500"], right_answer: "201" },
{ question: "What is a foreign key in database?", choices: ["Reference to primary key in another table", "Unique identifier", "Index for sorting", "Backup key"], right_answer: "Reference to primary key in another table" },
{ question: "Which method returns first element satisfying condition?", choices: ["find()", "filter()", "search()", "locate()"], right_answer: "find()" },
{ question: "What is the purpose of 'abstract' class in Java?", choices: ["Cannot be instantiated", "Must be inherited", "Contains abstract methods", "All of the above"], right_answer: "All of the above" },
{ question: "Which algorithm finds all possible solutions?", choices: ["Backtracking", "Greedy", "Dynamic Programming", "Divide and Conquer"], right_answer: "Backtracking" },
{ question: "What is the output of 'typeof NaN' in JavaScript?", choices: ["number", "NaN", "undefined", "string"], right_answer: "number" },
{ question: "Which principle suggests 'software entities should be open for extension but closed for modification'?", choices: ["Open/Closed Principle", "Single Responsibility", "Liskov Substitution", "Interface Segregation"], right_answer: "Open/Closed Principle" },
{ question: "What is the time complexity of inserting at beginning of array?", choices: ["O(n)", "O(1)", "O(log n)", "O(n log n)"], right_answer: "O(n)" },
{ question: "Which method removes duplicates from array?", choices: ["[...new Set(array)]", "array.unique()", "array.removeDuplicates()", "array.filterDuplicates()"], right_answer: "[...new Set(array)]" },
{ question: "What is the purpose of 'interface' in Java?", choices: ["Defines contract for classes", "Implements methods", "Creates objects", "Defines variables"], right_answer: "Defines contract for classes" },
{ question: "Which pattern defines one-to-many dependency between objects?", choices: ["Observer Pattern", "Singleton Pattern", "Factory Pattern", "Builder Pattern"], right_answer: "Observer Pattern" },
{ question: "What is the difference between 'let' and 'const'?", choices: ["const cannot be reassigned", "let cannot be reassigned", "const has function scope", "No difference"], right_answer: "const cannot be reassigned" },
{ question: "Which method accumulates array elements into single value?", choices: ["reduce()", "map()", "filter()", "forEach()"], right_answer: "reduce()" },
{ question: "What is the purpose of 'final' keyword in Java?", choices: ["Prevents modification", "Defines constants", "Prevents inheritance", "All of the above"], right_answer: "All of the above" },
{ question: "Which algorithm is used for minimum spanning tree?", choices: ["Prim's Algorithm", "Dijkstra's Algorithm", "A* Search", "Binary Search"], right_answer: "Prim's Algorithm" },
{ question: "What is the output of '[] == []' in JavaScript?", choices: ["false", "true", "undefined", "Error"], right_answer: "false" },
{ question: "Which principle suggests 'subtypes must be substitutable for their base types'?", choices: ["Liskov Substitution Principle", "Open/Closed Principle", "Single Responsibility", "Interface Segregation"], right_answer: "Liskov Substitution Principle" },
{ question: "What is the time complexity of searching in binary search tree?", choices: ["O(log n)", "O(n)", "O(1)", "O(n log n)"], right_answer: "O(log n)" },
{ question: "Which method creates new array with elements passing test?", choices: ["filter()", "map()", "reduce()", "find()"], right_answer: "filter()" },
{ question: "What is the purpose of 'static' keyword in Java?", choices: ["Belongs to class rather than instance", "Cannot be changed", "Must be inherited", "Creates objects"], right_answer: "Belongs to class rather than instance" },
{ question: "Which pattern separates business logic from presentation?", choices: ["MVC Pattern", "Singleton Pattern", "Factory Pattern", "Observer Pattern"], right_answer: "MVC Pattern" },
{ question: "What is the difference between 'null' and 'undefined'?", choices: ["null is intentional absence, undefined is default", "undefined is intentional absence", "No difference", "null is for numbers, undefined for strings"], right_answer: "null is intentional absence, undefined is default" },
{ question: "Which method converts array-like object to array?", choices: ["Array.from()", "Array.toArray()", "Object.convert()", "array.like()"], right_answer: "Array.from()" },
{ question: "What is the purpose of 'volatile' keyword in Java?", choices: ["Ensures variable visibility across threads", "Makes variable constant", "Prevents inheritance", "Defines abstract methods"], right_answer: "Ensures variable visibility across threads" },
{ question: "Which algorithm uses dynamic programming?", choices: ["Fibonacci with memoization", "Bubble Sort", "Binary Search", "Quick Sort"], right_answer: "Fibonacci with memoization" },
{ question: "What is the output of '1 + '1' - 1' in JavaScript?", choices: ["10", "11", "0", "Error"], right_answer: "10" },
{ question: "Which principle suggests 'many client-specific interfaces are better than one general-purpose interface'?", choices: ["Interface Segregation Principle", "Single Responsibility", "Open/Closed", "Liskov Substitution"], right_answer: "Interface Segregation Principle" },
{ question: "What is the time complexity of heap sort?", choices: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], right_answer: "O(n log n)" },
{ question: "Which method checks if array includes value?", choices: ["includes()", "contains()", "has()", "find()"], right_answer: "includes()" },
{ question: "What is the purpose of 'synchronized' keyword in Java?", choices: ["Prevents thread interference", "Makes methods faster", "Creates multiple threads", "Stops threads"], right_answer: "Prevents thread interference" },
{ question: "Which pattern creates complex objects step by step?", choices: ["Builder Pattern", "Factory Pattern", "Singleton Pattern", "Prototype Pattern"], right_answer: "Builder Pattern" },
{ question: "What is the difference between 'deep copy' and 'shallow copy'?", choices: ["Deep copy duplicates all levels, shallow only first level", "Shallow copy duplicates all levels", "No difference", "Deep copy is faster"], right_answer: "Deep copy duplicates all levels, shallow only first level" },
{ question: "Which method returns array of object's own properties?", choices: ["Object.keys()", "Object.values()", "Object.entries()", "Object.properties()"], right_answer: "Object.keys()" },
{ question: "What is the purpose of 'transient' keyword in Java?", choices: ["Excludes field from serialization", "Makes field visible to all threads", "Prevents inheritance", "Defines constants"], right_answer: "Excludes field from serialization" },
{ question: "Which algorithm has O(n log n) worst-case time complexity?", choices: ["Merge Sort", "Quick Sort", "Bubble Sort", "Selection Sort"], right_answer: "Merge Sort" },
{ question: "What is the output of 'Boolean('false')' in JavaScript?", choices: ["true", "false", "undefined", "Error"], right_answer: "true" },
{ question: "Which SOLID principle is about dependency inversion?", choices: ["Dependency Inversion Principle", "Single Responsibility", "Open/Closed", "Liskov Substitution"], right_answer: "Dependency Inversion Principle" },
{ question: "What is the time complexity of inserting in linked list at beginning?", choices: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], right_answer: "O(1)" },
{ question: "Which method checks if all elements pass test?", choices: ["every()", "some()", "filter()", "find()"], right_answer: "every()" },
{ question: "What is the purpose of 'default' method in Java interface?", choices: ["Provides default implementation", "Must be implemented by classes", "Defines abstract methods", "Creates objects"], right_answer: "Provides default implementation" },
{ question: "Which pattern creates new objects by cloning existing ones?", choices: ["Prototype Pattern", "Factory Pattern", "Builder Pattern", "Singleton Pattern"], right_answer: "Prototype Pattern" },
{ question: "What is the difference between 'async/await' and 'Promises'?", choices: ["async/await is syntactic sugar for Promises", "Promises are older syntax", "No difference", "async/await is for synchronous code"], right_answer: "async/await is syntactic sugar for Promises" },
{ question: "Which method returns new array with merged arrays?", choices: ["concat()", "merge()", "join()", "combine()"], right_answer: "concat()" },
{ question: "What is the purpose of 'assert' in Python?", choices: ["Debugging aid that tests condition", "Defines variables", "Creates functions", "Imports libraries"], right_answer: "Debugging aid that tests condition" },
{ question: "Which algorithm is used for pattern searching in string?", choices: ["KMP Algorithm", "Binary Search", "Quick Sort", "Merge Sort"], right_answer: "KMP Algorithm" },
{ question: "What is the output of 'Math.max()' in JavaScript?", choices: ["-Infinity", "0", "undefined", "Error"], right_answer: "-Infinity" },
{ question: "What is the purpose of 'this' binding in JavaScript?", choices: ["Refers to current execution context", "Creates new objects", "Defines classes", "Imports modules"], right_answer: "Refers to current execution context" },
{ question: "Which method creates new array with subarray elements?", choices: ["flat()", "map()", "filter()", "reduce()"], right_answer: "flat()" },
{ question: "What is the purpose of 'namespace' in C++?", choices: ["Prevents naming conflicts", "Creates classes", "Defines variables", "Imports libraries"], right_answer: "Prevents naming conflicts" },
{ question: "Which algorithm guarantees shortest path in weighted graph?", choices: ["Dijkstra's Algorithm", "BFS", "DFS", "A* Search"], right_answer: "Dijkstra's Algorithm" },
{ question: "What is the output of '[] + {}' in JavaScript?", choices: ["[object Object]", "{}", "[]", "Error"], right_answer: "[object Object]" },
{ question: "Which method returns string representation of array?", choices: ["toString()", "join()", "string()", "convert()"], right_answer: "toString()" },
{ question: "What is the purpose of 'lambda' functions in Python?", choices: ["Create anonymous functions", "Define classes", "Create loops", "Import modules"], right_answer: "Create anonymous functions" },
{ question: "Which pattern provides a way to access elements of collection sequentially?", choices: ["Iterator Pattern", "Observer Pattern", "Singleton Pattern", "Factory Pattern"], right_answer: "Iterator Pattern" },
{ question: "What is the difference between 'pass by value' and 'pass by reference'?", choices: ["Pass by value copies value, pass by reference copies address", "Pass by reference copies value", "No difference", "Pass by value is for primitives only"], right_answer: "Pass by value copies value, pass by reference copies address" },
{ question: "Which method creates new array with reversed elements?", choices: ["reverse()", "sort()", "flip()", "invert()"], right_answer: "reverse()" },
{ question: "What is the purpose of 'decorator' in Python?", choices: ["Modifies function behavior", "Defines classes", "Creates variables", "Imports libraries"], right_answer: "Modifies function behavior" },
{ question: "Which algorithm is used for cycle detection in graph?", choices: ["Floyd's Cycle Detection", "Dijkstra's Algorithm", "BFS", "DFS"], right_answer: "Floyd's Cycle Detection" },
{ question: "What is the output of 'typeof typeof 1' in JavaScript?", choices: ["string", "number", "undefined", "Error"], right_answer: "string" },
{ question: "Which method returns primitive value of object?", choices: ["valueOf()", "toString()", "toValue()", "primitive()"], right_answer: "valueOf()" },
{ question: "What is the purpose of 'friend' function in C++?", choices: ["Access private members of class", "Create friendships between objects", "Define public methods", "Import libraries"], right_answer: "Access private members of class" },
{ question: "Which algorithm has best-case time complexity O(n)?", choices: ["Bubble Sort", "Quick Sort", "Merge Sort", "Heap Sort"], right_answer: "Bubble Sort" },
{ question: "What is the purpose of 'yield' keyword in Python?", choices: ["Pauses function execution", "Returns value from function", "Defines generator functions", "All of the above"], right_answer: "All of the above" }
],

// hard 


[
{ question: "What is the time complexity of the Ackermann function?", choices: ["O(2^(2^(2^...))) - non-primitive recursive", "O(n!)", "O(2^n)", "O(n^2)"], right_answer: "O(2^(2^(2^...))) - non-primitive recursive" },
{ question: "Which algorithm solves the halting problem for Turing machines?", choices: ["No algorithm exists", "Turing's Algorithm", "Church's Theorem", "Halting Algorithm"], right_answer: "No algorithm exists" },
{ question: "What is the Church-Turing thesis?", choices: ["Any computable function can be computed by a Turing machine", "Church and Turing were colleagues", "A theorem about lambda calculus", "A programming paradigm"], right_answer: "Any computable function can be computed by a Turing machine" },
{ question: "In the P vs NP problem, what does NP-complete mean?", choices: ["Every problem in NP can be reduced to it in polynomial time", "Problems that cannot be solved", "Problems with exponential time complexity", "Parallel computing problems"], right_answer: "Every problem in NP can be reduced to it in polynomial time" },
{ question: "What is the Curry-Howard correspondence?", choices: ["Proofs as programs, propositions as types", "A type of curry in programming", "Howard's programming language", "A database normalization form"], right_answer: "Proofs as programs, propositions as types" },
{ question: "Which computational model is more powerful than Turing machines?", choices: ["None - Turing machines are the most powerful", "Quantum computers", "Oracle machines", "Neural networks"], right_answer: "None - Turing machines are the most powerful" },
{ question: "What is the Y combinator in lambda calculus?", choices: ["A fixed-point combinator", "A sorting algorithm", "A type of function currying", "A recursive data structure"], right_answer: "A fixed-point combinator" },
{ question: "In type theory, what is the difference between dependent types and simple types?", choices: ["Dependent types can depend on values", "Simple types are more complex", "Dependent types are faster", "No difference"], right_answer: "Dependent types can depend on values" },
{ question: "What is the purpose of monads in functional programming?", choices: ["To handle side effects in pure functional languages", "To make code faster", "To create objects", "For memory management"], right_answer: "To handle side effects in pure functional languages" },
{ question: "Which problem was the first proven to be NP-complete?", choices: ["Boolean satisfiability problem (SAT)", "Traveling salesman problem", "Knapsack problem", "Graph coloring"], right_answer: "Boolean satisfiability problem (SAT)" },
{ question: "What is the pumping lemma used for?", choices: ["Proving languages are not regular", "Memory management", "String manipulation", "Data compression"], right_answer: "Proving languages are not regular" },
{ question: "In compiler design, what is the difference between LL and LR parsing?", choices: ["LL is top-down, LR is bottom-up", "LL is bottom-up, LR is top-down", "LL is for left recursion, LR for right", "No difference"], right_answer: "LL is top-down, LR is bottom-up" },
{ question: "What is the CAP theorem in distributed systems?", choices: ["Consistency, Availability, Partition tolerance - pick two", "A theorem about capacity", "A programming pattern", "A cache algorithm"], right_answer: "Consistency, Availability, Partition tolerance - pick two" },
{ question: "Which garbage collection algorithm has the best worst-case performance?", choices: ["Generational GC", "Reference counting", "Mark-and-sweep", "Copying GC"], right_answer: "Generational GC" },
{ question: "What is the difference between structural and nominal type systems?", choices: ["Structural: based on structure; Nominal: based on names", "Structural: based on names; Nominal: based on structure", "No difference", "Structural is for objects, nominal for primitives"], right_answer: "Structural: based on structure; Nominal: based on names" },
{ question: "In the context of databases, what is phantom read?", choices: ["When a transaction re-executes a query and gets different rows", "Reading deleted data", "A type of database ghost", "Parallel reading"], right_answer: "When a transaction re-executes a query and gets different rows" },
{ question: "What is the purpose of continuation-passing style (CPS)?", choices: ["To make control flow explicit", "To improve performance", "For error handling", "For memory allocation"], right_answer: "To make control flow explicit" },
{ question: "Which algorithm has the best known approximation ratio for the traveling salesman problem?", choices: ["Christofides algorithm (1.5-approximation)", "Nearest neighbor (log n)", "Brute force (1-approximation)", "Genetic algorithms (2-approximation)"], right_answer: "Christofides algorithm (1.5-approximation)" },
{ question: "What is the difference between bisimulation and isomorphism in process calculus?", choices: ["Bisimulation: behavioral equivalence; Isomorphism: structural identity", "No difference", "Bisimulation is stronger", "Isomorphism is for graphs only"], right_answer: "Bisimulation: behavioral equivalence; Isomorphism: structural identity" },
{ question: "In quantum computing, what is the time complexity of Shor's algorithm?", choices: ["O((log N)^3) for factorization", "O(2^n)", "O(n!)", "O(n^2)"], right_answer: "O((log N)^3) for factorization" },
{ question: "What is the purpose of the visitor pattern in dealing with ASTs?", choices: ["To separate algorithms from object structures", "To visit nodes in order", "For memory management", "For code generation"], right_answer: "To separate algorithms from object structures" },
{ question: "Which consistency model is used in distributed databases like Cassandra?", choices: ["Eventual consistency", "Strong consistency", "Linearizability", "Sequential consistency"], right_answer: "Eventual consistency" },
{ question: "What is the difference between eager and lazy evaluation?", choices: ["Eager: compute now; Lazy: compute when needed", "Eager: compute when needed; Lazy: compute now", "No difference", "Eager is for strict languages, lazy for functional"], right_answer: "Eager: compute now; Lazy: compute when needed" },
{ question: "In type theory, what is the difference between covariance and contravariance?", choices: ["Covariance: preserves ordering; Contravariance: reverses ordering", "No difference", "Covariance is for functions, contravariance for objects", "Covariance reverses ordering"], right_answer: "Covariance: preserves ordering; Contravariance: reverses ordering" },
{ question: "What is the pumping length in the pumping lemma for regular languages?", choices: ["The number of states in a minimal DFA", "The length of the alphabet", "The number of variables", "A random number"], right_answer: "The number of states in a minimal DFA" },
{ question: "Which concurrency control protocol uses timestamps for serializability?", choices: ["Timestamp ordering protocol", "Two-phase locking", "Optimistic concurrency control", "Pessimistic locking"], right_answer: "Timestamp ordering protocol" },
{ question: "What is the difference between α-conversion and β-reduction in lambda calculus?", choices: ["α: rename bound variables; β: function application", "α: function application; β: rename variables", "No difference", "α is for types, β for values"], right_answer: "α: rename bound variables; β: function application" },
{ question: "In distributed systems, what is the Byzantine generals problem?", choices: ["Reaching consensus with faulty components", "A military strategy", "A network protocol", "A sorting algorithm"], right_answer: "Reaching consensus with faulty components" },
{ question: "Which memory allocation algorithm suffers from external fragmentation?", choices: ["First-fit and best-fit", "Buddy system", "Slab allocation", "Garbage collection"], right_answer: "First-fit and best-fit" },
{ question: "What is the purpose of defunctionalization in compiler optimization?", choices: ["To replace higher-order functions with first-order", "To remove unused functions", "To inline functions", "To optimize tail calls"], right_answer: "To replace higher-order functions with first-order" },
{ question: "In complexity theory, what is the polynomial hierarchy?", choices: ["A generalization of P, NP, co-NP", "A set of polynomial-time algorithms", "A hierarchy of functions", "A type of data structure"], right_answer: "A generalization of P, NP, co-NP" },
{ question: "What is the difference between soundness and completeness in logic?", choices: ["Soundness: only true theorems; Completeness: all true statements provable", "Soundness: all true statements provable; Completeness: only true theorems", "No difference", "Soundness is for syntax, completeness for semantics"], right_answer: "Soundness: only true theorems; Completeness: all true statements provable" },
{ question: "Which graph algorithm has time complexity O(|V|^3) for all pairs shortest path?", choices: ["Floyd-Warshall algorithm", "Dijkstra's algorithm", "Bellman-Ford", "A* search"], right_answer: "Floyd-Warshall algorithm" },
{ question: "What is the purpose of effect systems in programming languages?", choices: ["To track and control side effects", "To improve performance", "For memory management", "For error handling"], right_answer: "To track and control side effects" },
{ question: "In database theory, what is the difference between 3NF and BCNF?", choices: ["BCNF is stricter than 3NF", "3NF is stricter than BCNF", "No difference", "3NF is for relations, BCNF for objects"], right_answer: "BCNF is stricter than 3NF" },
{ question: "What is the Rice's theorem about?", choices: ["All non-trivial semantic properties of programs are undecidable", "Rice is good for programming", "A theorem about rice production", "Decidability of syntax"], right_answer: "All non-trivial semantic properties of programs are undecidable" },
{ question: "Which concurrency primitive is non-blocking?", choices: ["Compare-and-swap (CAS)", "Mutex", "Semaphore", "Monitor"], right_answer: "Compare-and-swap (CAS)" },
{ question: "What is the difference between big-endian and little-endian?", choices: ["Big-endian: most significant byte first; Little-endian: least significant first", "Big-endian: least significant first; Little-endian: most significant first", "No difference", "Big-endian for big numbers, little for small"], right_answer: "Big-endian: most significant byte first; Little-endian: least significant first" },
{ question: "In formal verification, what is the difference between model checking and theorem proving?", choices: ["Model checking: exhaustive search; Theorem proving: logical deduction", "Model checking: logical deduction; Theorem proving: exhaustive search", "No difference", "Model checking for models, theorem proving for theorems"], right_answer: "Model checking: exhaustive search; Theorem proving: logical deduction" },
{ question: "What is the purpose of defmacro in Lisp?", choices: ["To create new syntactic constructs", "To define functions", "For memory management", "For error handling"], right_answer: "To create new syntactic constructs" },
{ question: "Which complexity class contains problems verifiable in quantum polynomial time?", choices: ["BQP", "NP", "P", "PSPACE"], right_answer: "BQP" },
{ question: "What is the difference between nominal and structural subtyping?", choices: ["Nominal: based on names; Structural: based on structure", "Nominal: based on structure; Structural: based on names", "No difference", "Nominal for objects, structural for functions"], right_answer: "Nominal: based on names; Structural: based on structure" },
{ question: "In operating systems, what is the difference between microkernel and monolithic kernel?", choices: ["Microkernel: minimal in kernel space; Monolithic: more in kernel space", "Microkernel: more in kernel space; Monolithic: minimal in kernel space", "No difference", "Microkernel for microcomputers"], right_answer: "Microkernel: minimal in kernel space; Monolithic: more in kernel space" },
{ question: "What is the purpose of defunctionalization in program transformation?", choices: ["To eliminate higher-order functions", "To remove unused code", "To optimize loops", "For memory allocation"], right_answer: "To eliminate higher-order functions" },
{ question: "Which algorithm finds strongly connected components in a graph?", choices: ["Kosaraju's algorithm", "Dijkstra's algorithm", "Prim's algorithm", "Kruskal's algorithm"], right_answer: "Kosaraju's algorithm" },
{ question: "What is the difference between early and late binding?", choices: ["Early: at compile time; Late: at runtime", "Early: at runtime; Late: at compile time", "No difference", "Early for early languages, late for modern"], right_answer: "Early: at compile time; Late: at runtime" },
{ question: "In type theory, what is the difference between intensional and extensional equality?", choices: ["Intensional: same implementation; Extensional: same behavior", "Intensional: same behavior; Extensional: same implementation", "No difference", "Intensional for integers, extensional for strings"], right_answer: "Intensional: same implementation; Extensional: same behavior" },
{ question: "What is the purpose of the Raft consensus algorithm?", choices: ["To manage replicated logs in distributed systems", "For rafting data", "A sorting algorithm", "For memory management"], right_answer: "To manage replicated logs in distributed systems" },
{ question: "Which memory consistency model is used in x86 processors?", choices: ["Total Store Order (TSO)", "Sequential consistency", "Weak consistency", "Release consistency"], right_answer: "Total Store Order (TSO)" },
{ question: "What is the difference between green threads and OS threads?", choices: ["Green threads: managed by runtime; OS threads: by operating system", "Green threads: by OS; OS threads: by runtime", "No difference", "Green threads are greener"], right_answer: "Green threads: managed by runtime; OS threads: by operating system" },
{ question: "In compiler construction, what is the purpose of static single assignment (SSA) form?", choices: ["To simplify optimizations by assigning each variable once", "To assign variables statically", "For single assignment languages", "To make code slower"], right_answer: "To simplify optimizations by assigning each variable once" },
{ question: "Which problem is EXPTIME-complete?", choices: ["Generalized chess", "Boolean SAT", "Graph coloring", "Sorting"], right_answer: "Generalized chess" },
{ question: "What is the difference between call-by-name and call-by-need?", choices: ["Call-by-need: memoized call-by-name", "Call-by-name: memoized call-by-need", "No difference", "Call-by-name for names, call-by-need for needs"], right_answer: "Call-by-need: memoized call-by-name" },
{ question: "In database systems, what is write-ahead logging?", choices: ["Log writes before applying to database", "Write after logging", "A type of write optimization", "For read-only databases"], right_answer: "Log writes before applying to database" },
{ question: "What is the purpose of the actor model in concurrent programming?", choices: ["To handle concurrency through message passing", "For actor-based programming", "To create movies", "For sequential processing"], right_answer: "To handle concurrency through message passing" },
{ question: "Which graph problem is MAX-SNP hard?", choices: ["Maximum cut", "Shortest path", "Minimum spanning tree", "Graph isomorphism"], right_answer: "Maximum cut" },
{ question: "What is the difference between affine types and linear types?", choices: ["Linear: must be used exactly once; Affine: at most once", "Affine: must be used exactly once; Linear: at most once", "No difference", "Affine for affine transforms, linear for lines"], right_answer: "Linear: must be used exactly once; Affine: at most once" },
{ question: "In computational geometry, what is the sweepline algorithm used for?", choices: ["Solving geometric problems by sweeping a line", "For cleaning geometry", "A type of sort", "For line drawing"], right_answer: "Solving geometric problems by sweeping a line" },
{ question: "What is the purpose of separation logic?", choices: ["To reason about heap-manipulating programs", "To separate concerns", "For memory separation", "For distributed systems"], right_answer: "To reason about heap-manipulating programs" },
{ question: "Which cryptographic protocol provides zero-knowledge proofs?", choices: ["zk-SNARKs", "RSA", "AES", "SHA-256"], right_answer: "zk-SNARKs" },
{ question: "What is the difference between transparent and opaque pointers?", choices: ["Transparent: can see through; Opaque: cannot see implementation", "Opaque: can see through; Transparent: cannot see", "No difference", "Transparent for GUI, opaque for CLI"], right_answer: "Transparent: can see through; Opaque: cannot see implementation" },
{ question: "In type systems, what is row polymorphism?", choices: ["Polymorphism over record fields", "A type of row", "For spreadsheet programming", "A database feature"], right_answer: "Polymorphism over record fields" },
{ question: "What is the purpose of the Paxos algorithm?", choices: ["To achieve consensus in distributed systems", "For packing data", "A sorting algorithm", "For memory allocation"], right_answer: "To achieve consensus in distributed systems" },
{ question: "Which memory allocation algorithm uses a buddy system?", choices: ["Power-of-two allocator", "First-fit allocator", "Best-fit allocator", "Garbage collector"], right_answer: "Power-of-two allocator" },
{ question: "What is the difference between nominal and structural typing systems?", choices: ["Nominal: based on declared names; Structural: based on structure", "Structural: based on names; Nominal: based on structure", "No difference", "Nominal for nouns, structural for verbs"], right_answer: "Nominal: based on declared names; Structural: based on structure" },
{ question: "In formal languages, what is the Chomsky hierarchy?", choices: ["A hierarchy of formal grammars", "A hierarchy of languages", "Chomsky's programming language", "A type of sort"], right_answer: "A hierarchy of formal grammars" },
{ question: "What is the purpose of defunctionalization in program analysis?", choices: ["To transform higher-order functions to first-order", "To remove functions", "To analyze function definitions", "For functional programming"], right_answer: "To transform higher-order functions to first-order" },
{ question: "Which problem is PSPACE-complete?", choices: ["Quantified Boolean Formula (QBF)", "Boolean SAT", "Graph coloring", "Sorting"], right_answer: "Quantified Boolean Formula (QBF)" },
{ question: "What is the difference between call-by-value and call-by-reference?", choices: ["Call-by-value: copies value; Call-by-reference: passes reference", "Call-by-reference: copies value; Call-by-value: passes reference", "No difference", "Call-by-value for values, call-by-reference for references"], right_answer: "Call-by-value: copies value; Call-by-reference: passes reference" },
{ question: "In database systems, what is multiversion concurrency control (MVCC)?", choices: ["Multiple versions of data for concurrent access", "Multiple versions of control", "A type of version control", "For multi-version databases"], right_answer: "Multiple versions of data for concurrent access" },
{ question: "What is the purpose of the actor model in distributed systems?", choices: ["To handle concurrency through isolated actors", "For acting in distributed systems", "A model for actors", "For sequential processing"], right_answer: "To handle concurrency through isolated actors" },
{ question: "Which graph algorithm finds the maximum flow in a network?", choices: ["Edmonds-Karp algorithm", "Dijkstra's algorithm", "Prim's algorithm", "Kruskal's algorithm"], right_answer: "Edmonds-Karp algorithm" },
{ question: "What is the difference between concrete and abstract syntax trees?", choices: ["Concrete: with all syntax details; Abstract: essential structure", "Abstract: with all syntax details; Concrete: essential structure", "No difference", "Concrete for concrete programming, abstract for abstract"], right_answer: "Concrete: with all syntax details; Abstract: essential structure" },
{ question: "In programming languages, what is the purpose of hygienic macros?", choices: ["To avoid variable capture in macro expansion", "For clean macros", "To make macros faster", "For macro hygiene"], right_answer: "To avoid variable capture in macro expansion" },
{ question: "Which complexity class contains problems solvable in polynomial space?", choices: ["PSPACE", "P", "NP", "EXPTIME"], right_answer: "PSPACE" },
{ question: "What is the difference between synchronous and asynchronous message passing?", choices: ["Synchronous: sender waits; Asynchronous: sender continues", "Asynchronous: sender waits; Synchronous: sender continues", "No difference", "Synchronous for sync, asynchronous for async"], right_answer: "Synchronous: sender waits; Asynchronous: sender continues" },
{ question: "In type theory, what is the difference between predicative and impredicative polymorphism?", choices: ["Predicative: type quantifiers range over smaller types; Impredicative: over all types", "Impredicative: over smaller types; Predicative: over all types", "No difference", "Predicative for prediction, impredicative for imprediction"], right_answer: "Predicative: type quantifiers range over smaller types; Impredicative: over all types" },
{ question: "What is the purpose of the Bloom filter data structure?", choices: ["Probabilistic set membership testing", "For blooming data", "A type of filter", "For exact set membership"], right_answer: "Probabilistic set membership testing" },
{ question: "Which concurrency model uses communicating sequential processes?", choices: ["CSP (Hoare)", "Actor model", "Shared memory", "Message passing"], right_answer: "CSP (Hoare)" },
{ question: "What is the difference between nominal and structural equivalence in type systems?", choices: ["Nominal: based on names; Structural: based on structure", "Structural: based on names; Nominal: based on structure", "No difference", "Nominal for names, structural for structures"], right_answer: "Nominal: based on names; Structural: based on structure" },
{ question: "In compiler optimization, what is the purpose of common subexpression elimination?", choices: ["To avoid recomputing same expression", "To eliminate common expressions", "To make expressions common", "For expression optimization"], right_answer: "To avoid recomputing same expression" },
{ question: "Which problem is RE-complete?", choices: ["Halting problem", "Boolean SAT", "Graph isomorphism", "Sorting"], right_answer: "Halting problem" },
{ question: "What is the difference between call-by-push-value and call-by-value?", choices: ["Call-by-push-value: combines call-by-value and call-by-name", "Call-by-value: combines call-by-push-value and call-by-name", "No difference", "Call-by-push-value for pushing values"], right_answer: "Call-by-push-value: combines call-by-value and call-by-name" },
{ question: "In distributed systems, what is the two-phase commit protocol?", choices: ["A protocol for distributed transaction commit", "A two-phase protocol", "For committing in two phases", "A type of commit"], right_answer: "A protocol for distributed transaction commit" },
{ question: "What is the purpose of the visitor pattern in compiler design?", choices: ["To separate algorithms from AST structure", "To visit nodes", "For AST traversal", "For code generation"], right_answer: "To separate algorithms from AST structure" },
{ question: "Which graph algorithm finds the minimum cut in a graph?", choices: ["Stoer-Wagner algorithm", "Dijkstra's algorithm", "Prim's algorithm", "Kruskal's algorithm"], right_answer: "Stoer-Wagner algorithm" },
{ question: "What is the difference between concrete and abstract interpretation?", choices: ["Concrete: actual execution; Abstract: approximate execution", "Abstract: actual execution; Concrete: approximate execution", "No difference", "Concrete for concrete, abstract for abstract"], right_answer: "Concrete: actual execution; Abstract: approximate execution" },
{ question: "In programming languages, what is the purpose of effect handlers?", choices: ["To handle computational effects in a structured way", "To handle side effects", "For error handling", "For effect management"], right_answer: "To handle computational effects in a structured way" },
{ question: "Which complexity class contains problems with interactive proofs?", choices: ["IP", "NP", "P", "PSPACE"], right_answer: "IP" },
{ question: "What is the difference between early and late binding in dynamic dispatch?", choices: ["Early: at compile time; Late: at runtime", "Late: at compile time; Early: at runtime", "No difference", "Early for early languages, late for late languages"], right_answer: "Early: at compile time; Late: at runtime" },
{ question: "In type theory, what is the difference between positive and negative position in type operators?", choices: ["Positive: in result; Negative: in arguments", "Negative: in result; Positive: in arguments", "No difference", "Positive for positive types, negative for negative"], right_answer: "Positive: in result; Negative: in arguments" },
{ question: "What is the purpose of the skip list data structure?", choices: ["Probabilistic alternative to balanced trees", "For skipping lists", "A type of list", "For list skipping"], right_answer: "Probabilistic alternative to balanced trees" },
{ question: "Which concurrency primitive provides lock-free synchronization?", choices: ["Atomic compare-and-swap", "Mutex", "Semaphore", "Monitor"], right_answer: "Atomic compare-and-swap" },
{ question: "What is the difference between nominal and structural subtyping in object-oriented languages?", choices: ["Nominal: based on explicit declarations; Structural: based on methods", "Structural: based on declarations; Nominal: based on methods", "No difference", "Nominal for names, structural for structures"], right_answer: "Nominal: based on explicit declarations; Structural: based on methods" },
{ question: "In compiler construction, what is the purpose of register allocation via graph coloring?", choices: ["To assign registers without conflict", "To color graphs", "For register coloring", "For graph allocation"], right_answer: "To assign registers without conflict" },
{ question: "Which problem is #P-complete?", choices: ["Counting the number of solutions to SAT", "Boolean SAT", "Graph coloring", "Sorting"], right_answer: "Counting the number of solutions to SAT" },
{ question: "What is the difference between call-by-value and call-by-value-result?", choices: ["Call-by-value-result: copies back result", "Call-by-value: copies back result", "No difference", "Call-by-value-result for results"], right_answer: "Call-by-value-result: copies back result" },
{ question: "In distributed systems, what is the three-phase commit protocol?", choices: ["A non-blocking version of two-phase commit", "A three-phase protocol", "For committing in three phases", "A type of commit"], right_answer: "A non-blocking version of two-phase commit" },
{ question: "What is the purpose of the interpreter pattern in language implementation?", choices: ["To define a grammar and interpreter for sentences", "To interpret patterns", "For language interpretation", "For pattern matching"], right_answer: "To define a grammar and interpreter for sentences" },
{ question: "Which graph algorithm finds the maximum matching in a bipartite graph?", choices: ["Hopcroft-Karp algorithm", "Dijkstra's algorithm", "Prim's algorithm", "Kruskal's algorithm"], right_answer: "Hopcroft-Karp algorithm" },
{ question: "What is the difference between concrete and abstract syntax in language design?", choices: ["Concrete: surface syntax; Abstract: core structure", "Abstract: surface syntax; Concrete: core structure", "No difference", "Concrete for concrete languages, abstract for abstract"], right_answer: "Concrete: surface syntax; Abstract: core structure" },
{ question: "In programming languages, what is the purpose of delimited continuations?", choices: ["To capture and manipulate partial computations", "To continue delimited computations", "For continuation passing", "For delimited control"], right_answer: "To capture and manipulate partial computations" },
{ question: "Which complexity class contains problems with zero-knowledge proofs?", choices: ["ZK", "NP", "P", "PSPACE"], right_answer: "ZK" },
{ question: "What is the difference between static and dynamic method dispatch?", choices: ["Static: at compile time; Dynamic: at runtime", "Dynamic: at compile time; Static: at runtime", "No difference", "Static for static languages, dynamic for dynamic"], right_answer: "Static: at compile time; Dynamic: at runtime" },
{ question: "In type theory, what is the difference between intrinsic and extrinsic typing?", choices: ["Intrinsic: types are inherent; Extrinsic: types are specifications", "Extrinsic: types are inherent; Intrinsic: types are specifications", "No difference", "Intrinsic for internal, extrinsic for external"], right_answer: "Intrinsic: types are inherent; Extrinsic: types are specifications" },
{ question: "What is the purpose of the rope data structure?", choices: ["Efficient string manipulation", "For rope operations", "A type of string", "For string ropes"], right_answer: "Efficient string manipulation" },
{ question: "Which concurrency model uses software transactional memory?", choices: ["STM", "Actor model", "CSP", "Shared memory"], right_answer: "STM" },
{ question: "What is the difference between nominal and structural typing in module systems?", choices: ["Nominal: based on module names; Structural: based on signatures", "Structural: based on names; Nominal: based on signatures", "No difference", "Nominal for names, structural for structures"], right_answer: "Nominal: based on module names; Structural: based on signatures" },
{ question: "In compiler optimization, what is the purpose of loop invariant code motion?", choices: ["To move invariant code outside loops", "To make loops invariant", "For loop motion", "For invariant code"], right_answer: "To move invariant code outside loops" },
{ question: "Which problem is PTAS-hard?", choices: ["Maximum independent set on planar graphs", "Boolean SAT", "Graph coloring", "Sorting"], right_answer: "Maximum independent set on planar graphs" },
{ question: "What is the difference between call-by-reference and call-by-sharing?", choices: ["Call-by-sharing: objects are shared, but reassignment isn't visible", "Call-by-reference: objects are shared, reassignment is visible", "No difference", "Call-by-sharing for sharing, call-by-reference for references"], right_answer: "Call-by-sharing: objects are shared, but reassignment isn't visible" },
{ question: "In distributed systems, what is the virtual synchrony model?", choices: ["A model for group communication with virtual synchrony", "A virtual model", "For synchronous communication", "For virtual systems"], right_answer: "A model for group communication with virtual synchrony" },
{ question: "What is the purpose of the memento pattern in undo functionality?", choices: ["To capture and restore object state", "To remember mementos", "For undo operations", "For state capture"], right_answer: "To capture and restore object state" },
{ question: "Which graph algorithm finds the minimum spanning tree in a graph?", choices: ["Prim's algorithm", "Dijkstra's algorithm", "Bellman-Ford", "A* search"], right_answer: "Prim's algorithm" },
{ question: "What is the difference between concrete and abstract interpretation in program analysis?", choices: ["Concrete: exact execution; Abstract: approximate execution", "Abstract: exact execution; Concrete: approximate execution", "No difference", "Concrete for concrete programs, abstract for abstract"], right_answer: "Concrete: exact execution; Abstract: approximate execution" },
{ question: "In programming languages, what is the purpose of algebraic effects?", choices: ["To handle effects in a composable way", "To handle algebra", "For effect composition", "For algebraic operations"], right_answer: "To handle effects in a composable way" },
{ question: "Which complexity class contains problems with interactive proofs and multiple provers?", choices: ["MIP", "IP", "NP", "PSPACE"], right_answer: "MIP" },
{ question: "What is the difference between static and dynamic scoping?", choices: ["Static: determined by lexical structure; Dynamic: by call stack", "Dynamic: by lexical structure; Static: by call stack", "No difference", "Static for static languages, dynamic for dynamic"], right_answer: "Static: determined by lexical structure; Dynamic: by call stack" }
]

];  


const mathematicsQuestions = [
// easy
[
  { question: "What is 2 + 3?", choices: ["4", "5", "6", "7"], right_answer: "5" },
  { question: "What is 7 - 4?", choices: ["1", "2", "3", "4"], right_answer: "3" },
  { question: "What is 5 × 6?", choices: ["30", "11", "56", "35"], right_answer: "30" },
  { question: "What is 20 ÷ 5?", choices: ["2", "3", "4", "5"], right_answer: "4" },
  { question: "What is the next number: 1, 2, 3, ___?", choices: ["4", "5", "6", "7"], right_answer: "4" },
  { question: "What is 10% of 100?", choices: ["1", "5", "10", "20"], right_answer: "10" },
  { question: "What is the value of the digit 5 in 253?", choices: ["5", "50", "500", "5000"], right_answer: "50" },
  { question: "Which shape has 4 equal sides and 4 right angles?", choices: ["Rectangle", "Square", "Triangle", "Circle"], right_answer: "Square" },
  { question: "How many sides does a triangle have?", choices: ["2", "3", "4", "5"], right_answer: "3" },
  { question: "What is 3 + 4 × 2? (Order of operations)", choices: ["14", "11", "10", "7"], right_answer: "11" },
  { question: "What is 12 - 7 + 2?", choices: ["3", "5", "7", "9"], right_answer: "7" },
  { question: "What is half of 50?", choices: ["10", "20", "25", "30"], right_answer: "25" },
  { question: "What is a right angle in degrees?", choices: ["45°", "90°", "180°", "360°"], right_answer: "90°" },
  { question: "What is 9 × 9?", choices: ["72", "81", "99", "90"], right_answer: "81" },
  { question: "If you have 3 apples and get 2 more, how many apples do you have?", choices: ["4", "5", "6", "3"], right_answer: "5" },
  { question: "What is 100 − 45?", choices: ["45", "55", "65", "35"], right_answer: "55" },
  { question: "Which number is even?", choices: ["13", "17", "22", "31"], right_answer: "22" },
  { question: "Which number is prime?", choices: ["8", "9", "11", "12"], right_answer: "11" },
  { question: "What is 4 squared (4²)?", choices: ["8", "12", "16", "20"], right_answer: "16" },
  { question: "What is the perimeter of a square with side 5?", choices: ["10", "15", "20", "25"], right_answer: "20" },
  { question: "What is 0 multiplied by 9?", choices: ["0", "9", "1", "90"], right_answer: "0" },
  { question: "Convert 200 cents to dollars (USD).", choices: ["$0.20", "$2.00", "$20.00", "$200.00"], right_answer: "$2.00" },
  { question: "What is 15 divided by 3?", choices: ["3", "4", "5", "6"], right_answer: "5" },
  { question: "What is 7 × 8?", choices: ["48", "54", "56", "64"], right_answer: "56" },
  { question: "Which shape has no corners and one continuous curved line?", choices: ["Square", "Triangle", "Circle", "Rectangle"], right_answer: "Circle" },
  { question: "What is 1/2 + 1/4?", choices: ["1/4", "1/2", "3/4", "2/3"], right_answer: "3/4" },
  { question: "What is 25% as a fraction?", choices: ["1/2", "1/4", "1/5", "1/10"], right_answer: "1/4" },
  { question: "If a clock shows 3:00, what is the angle between the hour and minute hand?", choices: ["0°", "45°", "90°", "180°"], right_answer: "90°" },
  { question: "What is the greatest single-digit number?", choices: ["8", "9", "7", "6"], right_answer: "9" },
  { question: "What is 14 + 6?", choices: ["18", "20", "16", "22"], right_answer: "20" },
  { question: "What is the area of a rectangle with width 4 and length 6?", choices: ["10", "20", "24", "40"], right_answer: "24" },
  { question: "What is the decimal for 3/10?", choices: ["0.03", "0.3", "3.0", "0.33"], right_answer: "0.3" },
  { question: "If you roll a fair six-sided die, what is the probability of getting a 3?", choices: ["1/2", "1/3", "1/6", "1/4"], right_answer: "1/6" },
  { question: "What is 8 + 12?", choices: ["18", "20", "21", "22"], right_answer: "20" },
  { question: "Which is larger: 0.5 or 0.25?", choices: ["0.25", "0.5", "They are equal", "Cannot tell"], right_answer: "0.5" },
  { question: "What is the next prime after 7?", choices: ["9", "10", "11", "13"], right_answer: "11" },
  { question: "What is 6 × 7?", choices: ["36", "42", "48", "56"], right_answer: "42" },
  { question: "What is 1000 in Roman numerals?", choices: ["M", "D", "C", "L"], right_answer: "M" },
  { question: "Which is the smallest positive whole number?", choices: ["0", "1", "2", "−1"], right_answer: "1" },
  { question: "What is 3 × (2 + 4)?", choices: ["14", "18", "20", "12"], right_answer: "18" },
  { question: "If a pizza is cut into 8 equal slices and you eat 3, what fraction remains?", choices: ["3/8", "5/8", "1/2", "2/3"], right_answer: "5/8" },
  { question: "What is 11 + 11?", choices: ["20", "21", "22", "23"], right_answer: "22" },
  { question: "What is the mean (average) of 2, 4, and 6?", choices: ["3", "4", "5", "6"], right_answer: "4" },
  { question: "What is 2 to the power of 5 (2⁵)?", choices: ["10", "16", "32", "64"], right_answer: "32" },
  { question: "How many degrees are in a triangle's interior angles combined?", choices: ["90°", "180°", "270°", "360°"], right_answer: "180°" },
  { question: "What is 18 ÷ 3?", choices: ["3", "6", "9", "12"], right_answer: "6" },
  { question: "Which number is a multiple of both 2 and 3?", choices: ["6", "8", "9", "10"], right_answer: "6" },
  { question: "What is the value of π (pi) rounded to two decimals?", choices: ["3.12", "3.14", "3.16", "3.18"], right_answer: "3.14" },
  { question: "Which fraction is equivalent to 0.5?", choices: ["1/3", "1/2", "1/4", "2/5"], right_answer: "1/2" },
  { question: "If you save $2 every day, how much will you have after 7 days?", choices: ["$12", "$14", "$16", "$18"], right_answer: "$14" },
  { question: "What is 4! (4 factorial)?", choices: ["16", "24", "12", "8"], right_answer: "24" },
  { question: "Which is greater: 3/4 or 2/3?", choices: ["2/3", "3/4", "They are equal", "Cannot tell"], right_answer: "3/4" },
  { question: "What is the sum of interior angles of a quadrilateral?", choices: ["180°", "360°", "270°", "540°"], right_answer: "360°" },
  { question: "What is 0.25 as a percentage?", choices: ["0.25%", "2.5%", "25%", "250%"], right_answer: "25%" },
  { question: "What is the greatest common divisor (GCD) of 8 and 12?", choices: ["2", "4", "6", "8"], right_answer: "4" },
  { question: "Which number completes the pattern: 2, 4, 6, 8, ___?", choices: ["9", "10", "11", "12"], right_answer: "10" },
  { question: "What is the product of 1 and any number x?", choices: ["0", "1", "x", "2x"], right_answer: "x" },
  { question: "Which is an acute angle?", choices: ["30°", "90°", "120°", "180°"], right_answer: "30°" },
  { question: "What is 50% of 80?", choices: ["20", "30", "40", "50"], right_answer: "40" },
  { question: "If a book costs $15 and you pay with a $20 bill, what is the change?", choices: ["$3", "$4", "$5", "$6"], right_answer: "$5" },
  { question: "What is 3/5 expressed as a decimal?", choices: ["0.35", "0.5", "0.6", "0.75"], right_answer: "0.6" },
  { question: "Which is a composite number?", choices: ["2", "3", "4", "5"], right_answer: "4" },
  { question: "What is 7²?", choices: ["14", "35", "49", "56"], right_answer: "49" },
  { question: "If a rectangle has length 10 and width 2, what is its perimeter?", choices: ["12", "14", "22", "24"], right_answer: "24" },
  { question: "Which expression equals 9: 3 + 3 × 2 or (3 + 3) × 2?", choices: ["3 + 3 × 2", "(3 + 3) × 2", "Both", "Neither"], right_answer: "3 + 3 × 2" },
  { question: "What is the mode of the set [2, 3, 3, 5]?", choices: ["2", "3", "4", "5"], right_answer: "3" },
  { question: "What time is half past 7 on a digital clock?", choices: ["7:15", "7:30", "8:00", "6:30"], right_answer: "7:30" },
  { question: "What is 21 − 9?", choices: ["10", "11", "12", "13"], right_answer: "12" },
  { question: "Which is the reciprocal of 4?", choices: ["1/4", "4", "−4", "0.4"], right_answer: "1/4" },
  { question: "What is 2/3 + 1/3?", choices: ["1/3", "2/3", "3/3", "4/3"], right_answer: "3/3" },
  { question: "What is the simplest form of 6/8?", choices: ["3/4", "2/3", "6/8", "1/2"], right_answer: "3/4" },
  { question: "What is 30% of 50?", choices: ["5", "10", "15", "20"], right_answer: "15" },
  { question: "If a train leaves at 2:00 PM and the trip is 3 hours, what time does it arrive?", choices: ["4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"], right_answer: "5:00 PM" },
  { question: "How many centimeters are in a meter?", choices: ["10 cm", "100 cm", "1000 cm", "0.1 cm"], right_answer: "100 cm" },
  { question: "Which polygon has 5 sides?", choices: ["Triangle", "Quadrilateral", "Pentagon", "Hexagon"], right_answer: "Pentagon" },
  { question: "What is the value of 10 − (2 + 3)?", choices: ["3", "5", "7", "10"], right_answer: "5" },
  { question: "Which is a perfect square?", choices: ["6", "8", "9", "10"], right_answer: "9" },
  { question: "What is 45 ÷ 9?", choices: ["3", "4", "5", "6"], right_answer: "5" },
  { question: "What is 1/3 of 30?", choices: ["5", "7", "9", "10"], right_answer: "10" },
  { question: "Which unit measures mass in the metric system?", choices: ["Liter", "Meter", "Gram", "Second"], right_answer: "Gram" },
  { question: "What is the perimeter of an equilateral triangle with side 6?", choices: ["12", "18", "24", "36"], right_answer: "18" },
  { question: "What is 0.75 as a fraction?", choices: ["3/4", "2/3", "1/2", "4/5"], right_answer: "3/4" },
  { question: "Which number comes next: 5, 10, 15, ___?", choices: ["17", "18", "20", "25"], right_answer: "20" },
  { question: "What is 2 + 2 × 2 − 2?", choices: ["2", "4", "6", "8"], right_answer: "4" },
  { question: "How many minutes are in 2 hours?", choices: ["60", "90", "120", "180"], right_answer: "120" },
  { question: "Which is greater: 5/8 or 1/2?", choices: ["1/2", "5/8", "They are equal", "Cannot tell"], right_answer: "5/8" },
  { question: "Which is the smallest prime number?", choices: ["0", "1", "2", "3"], right_answer: "2" },
  { question: "What is the sum of 25 and 30?", choices: ["45", "50", "55", "60"], right_answer: "55" },
  { question: "If you multiply a number by 0, what is the result?", choices: ["0", "1", "The number", "Undefined"], right_answer: "0" },
  { question: "What is the area of a square with side length 7?", choices: ["14", "28", "49", "56"], right_answer: "49" },
  { question: "Which fraction is larger: 4/5 or 3/4?", choices: ["3/4", "4/5", "They are equal", "Cannot tell"], right_answer: "4/5" },
  { question: "What is 13 + 6?", choices: ["17", "18", "19", "20"], right_answer: "19" },
  { question: "What is 24 ÷ 6?", choices: ["3", "4", "5", "6"], right_answer: "4" },
  { question: "If a bag contains 2 red and 3 blue marbles, what fraction are blue?", choices: ["1/5", "2/5", "3/5", "4/5"], right_answer: "3/5" },
  { question: "What is the value of 5³?", choices: ["15", "25", "75", "125"], right_answer: "125" },
  { question: "Which angle is straight?", choices: ["90°", "180°", "45°", "360°"], right_answer: "180°" },
  { question: "What is the result of 100 ÷ 10?", choices: ["1", "5", "10", "100"], right_answer: "10" },
  { question: "Which is a multiple of 7?", choices: ["21", "22", "23", "25"], right_answer: "21" },
  { question: "What is 1 + 1 + 1 + 1 + 1?", choices: ["4", "5", "6", "1"], right_answer: "5" },
  { question: "What is 0.2 as a fraction?", choices: ["1/2", "1/5", "2/5", "1/10"], right_answer: "1/5" },
  { question: "If a rectangle has area 15 and width 3, what is the length?", choices: ["3", "4", "5", "6"], right_answer: "5" },
  { question: "What is the least common multiple (LCM) of 4 and 6?", choices: ["12", "24", "6", "8"], right_answer: "12" },
  { question: "Which is the additive identity (number that leaves others unchanged when added)?", choices: ["0", "1", "−1", "2"], right_answer: "0" },
  { question: "What is 3.5 + 2.5?", choices: ["5", "6", "7", "8"], right_answer: "6" },
  { question: "If a shirt priced $40 is discounted by 25%, what is the sale price?", choices: ["$10", "$20", "$30", "$40"], right_answer: "$30" },
  { question: "Which side lengths can form a triangle: 2, 3, and 6?", choices: ["Yes", "No"], right_answer: "No" }
],

// medium
[
  { question: "What is 15 + 28?", choices: ["33", "43", "53", "63"], right_answer: "43" },
  { question: "What is 8 × 12?", choices: ["80", "92", "96", "108"], right_answer: "96" },
  { question: "What is 84 ÷ 7?", choices: ["10", "11", "12", "13"], right_answer: "12" },
  { question: "What is 3/4 of 48?", choices: ["24", "30", "36", "40"], right_answer: "36" },
  { question: "What is 25% of 240?", choices: ["40", "50", "60", "70"], right_answer: "60" },
  { question: "Solve for x: 2x + 5 = 17", choices: ["5", "6", "7", "8"], right_answer: "6" },
  { question: "What is the area of a triangle with base 10 and height 6?", choices: ["30", "40", "60", "90"], right_answer: "30" },
  { question: "If the radius is 7, what is the circumference (use π)?", choices: ["14π", "7π", "49π", "28π"], right_answer: "14π" },
  { question: "What is √144?", choices: ["10", "11", "12", "14"], right_answer: "12" },
  { question: "What is 2³ + 3³?", choices: ["17", "35", "32", "27"], right_answer: "35" },
  { question: "If f(x) = 3x − 4, what is f(5)?", choices: ["9", "11", "13", "15"], right_answer: "11" },
  { question: "What is the median of [3, 7, 9, 12, 15]?", choices: ["7", "9", "10", "12"], right_answer: "9" },
  { question: "Which is a prime number?", choices: ["21", "29", "33", "35"], right_answer: "29" },
  { question: "What is the slope of the line through (1,2) and (4,11)?", choices: ["3", "9/3", "3", " (repeat)"], right_answer: "3" },
  { question: "Simplify: 5(2x − 3) = ?", choices: ["10x − 15", "7x − 8", "10x − 3", "2x − 15"], right_answer: "10x − 15" },
  { question: "Convert 0.875 to a fraction.", choices: ["7/8", "3/4", "13/16", "5/6"], right_answer: "7/8" },
  { question: "What is 11 × 11 − 11?", choices: ["110", "110", "110", "110"], right_answer: "110" },
  { question: "If a+b=10 and a−b=2, what is a?", choices: ["4", "6", "8", "10"], right_answer: "6" },
  { question: "What is the least common multiple (LCM) of 6 and 15?", choices: ["30", "45", "60", "90"], right_answer: "30" },
  { question: "What is the greatest common divisor (GCD) of 28 and 42?", choices: ["7", "14", "21", "28"], right_answer: "14" },
  { question: "If a circle has area 25π, what is the radius?", choices: ["5", "25", "√25", "10"], right_answer: "5" },
  { question: "What is 5! (factorial)?", choices: ["60", "120", "24", "720"], right_answer: "120" },
  { question: "What is the probability of rolling an even number on a fair six-sided die?", choices: ["1/2", "1/3", "2/3", "1/6"], right_answer: "1/2" },
  { question: "Solve: 4x − 9 = 11", choices: ["5", "4", "6", "8"], right_answer: "5" },
  { question: "What is the interior angle sum of a pentagon?", choices: ["540°", "360°", "720°", "180°"], right_answer: "540°" },
  { question: "What is 0.04 as a percentage?", choices: ["0.4%", "4%", "40%", "0.04%"], right_answer: "4%" },
  { question: "If y = x² and x = −3, what is y?", choices: ["9", "−9", "3", "−3"], right_answer: "9" },
  { question: "Which number is irrational?", choices: ["22/7", "√2", "3.5", "9/4"], right_answer: "√2" },
  { question: "What is the 7th term of the sequence 2, 4, 6, 8, ...?", choices: ["12", "14", "16", "18"], right_answer: "14" },
  { question: "A right triangle has legs 3 and 4. What is the hypotenuse?", choices: ["5", "6", "7", "√7"], right_answer: "5" },
  { question: "If a rectangle's length is tripled and width halved, area becomes what factor?", choices: ["3/2", "1", "2", "3"], right_answer: "3/2" },
  { question: "What is log₁₀(100)?", choices: ["1", "2", "10", "100"], right_answer: "2" },
  { question: "Which of these is a solution to x² − 5x + 6 = 0?", choices: ["1", "2", "3", "4"], right_answer: "2" },
  { question: "What is the harmonic mean of 4 and 12?", choices: ["6", "5", "6.857", "8"], right_answer: "6" },
  { question: "If the probability of rain is 0.3, what is the probability it does not rain?", choices: ["0.3", "0.7", "0.5", "0.9"], right_answer: "0.7" },
  { question: "Simplify: (x³)(x⁴) = ?", choices: ["x⁷", "x¹²", "x", "x⁰"], right_answer: "x⁷" },
  { question: "What is the arithmetic mean of 5, 10, and 20?", choices: ["10", "11.67", "12", "15"], right_answer: "11.67" },
  { question: "What is 2/5 ÷ 3/10?", choices: ["4/3", "1/3", "2/3", "4/5"], right_answer: "4/3" },
  { question: "Which angle is complementary to 35°?", choices: ["45°", "55°", "65°", "75°"], right_answer: "55°" },
  { question: "If a cube has side length 4, what is its volume?", choices: ["64", "16", "48", "32"], right_answer: "64" },
  { question: "What is the equation of a horizontal line through y = 7?", choices: ["x = 7", "y = 7", "y = x", "x + y = 7"], right_answer: "y = 7" },
  { question: "If 5 workers take 6 days, how many days for 3 workers (same rate)?", choices: ["10", "8", "12", "15"], right_answer: "10" },
  { question: "What is the derivative of f(x) = 3x² (basic calculus)?", choices: ["3x", "6x", "9x", "6x²"], right_answer: "6x" },
  { question: "What is the next number: 1, 1, 2, 3, 5, 8, ___?", choices: ["10", "11", "12", "13"], right_answer: "13" },
  { question: "If angle A is 40° and B is 60° in a triangle, what is angle C?", choices: ["80°", "90°", "100°", "60°"], right_answer: "80°" },
  { question: "What is 125 as 5³ expressed as a radical: ?", choices: ["³√125", "⁵√125", "²√125", "√125"], right_answer: "³√125" },
  { question: "A fair coin is flipped twice. What is the probability of two heads?", choices: ["1/4", "1/2", "1/3", "3/4"], right_answer: "1/4" },
  { question: "If a line has equation y = 2x + 1, what is y when x = 3?", choices: ["5", "6", "7", "8"], right_answer: "7" },
  { question: "What is the simplified form of (x² − 1)/(x − 1)?", choices: ["x + 1", "x − 1", "x² + 1", "1"], right_answer: "x + 1" },
  { question: "What is the percent change from 50 to 65?", choices: ["15%", "30%", "25%", "10%"], right_answer: "30%" },
  { question: "What is the distance between points (1,2) and (4,6)?", choices: ["5", "4", "√20", "√13"], right_answer: "√20" },
  { question: "What is the quadratic formula for ax² + bx + c = 0 (solving for x)?", choices: ["(−b ± √(b²−4ac))/(2a)", "(b ± √(b²−4ac))/(2a)", "(-b ± b²−4ac)/2a", "(-b ± √(4ac−b²))/(2a)"], right_answer: "(−b ± √(b²−4ac))/(2a)" },
  { question: "If two angles of a triangle are equal, what type of triangle is it?", choices: ["Scalene", "Isosceles", "Equilateral", "Right"], right_answer: "Isosceles" },
  { question: "Simplify: (a/b) × (b/a) = ?", choices: ["a²/b²", "1", "a/b", "b/a"], right_answer: "1" },
  { question: "What is the sum of the first 10 natural numbers?", choices: ["45", "55", "60", "65"], right_answer: "55" },
  { question: "If p(x) = x − 2, what is p(2)?", choices: ["0", "1", "2", "−2"], right_answer: "0" },
  { question: "Which is the solution set of |x| = 3?", choices: ["{3}", "{−3}", "{−3,3}", "{0}"], right_answer: "{−3,3}" },
  { question: "What is the volume of a cylinder with radius 3 and height 5 (use π)?", choices: ["45π", "15π", "30π", "9π"], right_answer: "45π" },
  { question: "What is the value of cos 0°?", choices: ["0", "1", "−1", "Undefined"], right_answer: "1" },
  { question: "If two events are independent, P(A and B) = ?", choices: ["P(A) + P(B)", "P(A) × P(B)", "P(A) / P(B)", "P(A) − P(B)"], right_answer: "P(A) × P(B)" },
  { question: "What is the base-2 representation (binary) of decimal 5?", choices: ["101", "100", "110", "111"], right_answer: "101" },
  { question: "What is the cube root of 27?", choices: ["2", "3", "9", "√3"], right_answer: "3" },
  { question: "If sin θ = 1/2 (0°<θ<90°), what is θ?", choices: ["30°", "45°", "60°", "90°"], right_answer: "30°" },
  { question: "What is the sum of interior angles of a hexagon?", choices: ["720°", "540°", "360°", "900°"], right_answer: "720°" },
  { question: "What is (x − 3)(x + 4) expanded?", choices: ["x² + x − 12", "x² − x − 12", "x² + 7x − 12", "x² − 7x − 12"], right_answer: "x² + x − 12" },
  { question: "What is the probability of drawing an ace from a standard 52-card deck?", choices: ["1/13", "1/4", "1/52", "4/13"], right_answer: "1/13" },
  { question: "If the sequence is geometric with first term 3 and ratio 2, what is term 4?", choices: ["12", "24", "36", "48"], right_answer: "24" },
  { question: "What is the decimal value of 7/16?", choices: ["0.375", "0.4375", "0.325", "0.45"], right_answer: "0.4375" },
  { question: "What is the equation of a circle centered at (0,0) with radius 5?", choices: ["x² + y² = 25", "x² + y² = 5", "(x−5)² + (y−5)² = 25", "x² + y² = √25"], right_answer: "x² + y² = 25" },
  { question: "What is the binomial coefficient C(5,2)?", choices: ["5", "10", "20", "15"], right_answer: "10" },
  { question: "If tan θ = opposite/adjacent and θ = 45°, what is tan θ?", choices: ["0", "1", "√2", "Undefined"], right_answer: "1" },
  { question: "What is the slope-intercept form of a line?", choices: ["y = mx + b", "ax + by = c", "y − y₁ = m(x − x₁)", "x = my + b"], right_answer: "y = mx + b" },
  { question: "What is the next prime after 31?", choices: ["33", "34", "37", "35"], right_answer: "37" },
  { question: "If 3x = 27, what is x?", choices: ["3", "6", "9", "27"], right_answer: "3" },
  { question: "What is the surface area of a cube with side length 4?", choices: ["64", "96", "48", "16"], right_answer: "96" },
  { question: "Which of these is a solution to x² + x − 6 = 0?", choices: ["−3", "2", "3", "−2"], right_answer: "2" },
  { question: "What is the decimal expansion of 1/8?", choices: ["0.125", "0.25", "0.2", "0.08"], right_answer: "0.125" },
  { question: "If two dice are rolled, what is the probability their sum is 7?", choices: ["1/6", "1/12", "1/8", "1/4"], right_answer: "1/6" },
  { question: "What is the factorization of x² − 9?", choices: ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 1)(x + 9)", "Prime"], right_answer: "(x − 3)(x + 3)" },
  { question: "If a line passes through (0,0) and (2,5), what is its equation?", choices: ["y = (5/2)x", "y = 2x + 1", "y = 5x", "y = (2/5)x"], right_answer: "y = (5/2)x" },
  { question: "What is the principal square root of 81?", choices: ["8", "9", "−9", "81"], right_answer: "9" },
  { question: "If the probability of event A is 0.4 and B is 0.5 and independent, P(A or B) = ?", choices: ["0.9", "0.7", "0.6", "0.8"], right_answer: "0.7" },
  { question: "What is the equation of the parabola y = x² shifted up 3 units?", choices: ["y = x² + 3", "y = x² − 3", "y = (x+3)²", "y = (x−3)²"], right_answer: "y = x² + 3" },
  { question: "What is the root mean square (RMS) of 3 and 4?", choices: ["3.5", "3.535...", "4", "3.25"], right_answer: "3.535..." },
  { question: "If the matrix [[1,2],[3,4]] multiplies vector [1,0], result is?", choices: ["[1,3]", "[2,4]", "[1,0]", "[3,4]"], right_answer: "[1,3]" },
  { question: "What is the remainder when 100 is divided by 7?", choices: ["2", "3", "4", "5"], right_answer: "2" },
  { question: "If the ratio of a:b is 3:4 and a+b=28, what is a?", choices: ["9", "12", "15", "18"], right_answer: "12" },
  { question: "What is the sum of the geometric series 1 + 2 + 4 + 8 up to 4 terms?", choices: ["15", "16", "8", "7"], right_answer: "15" },
  { question: "What is the inverse function of f(x)=2x+5?", choices: ["(x−5)/2", "(x+5)/2", "2(x−5)", "(x/2)+5"], right_answer: "(x−5)/2" },
  { question: "What is the centroid of a triangle (generally)?", choices: ["Intersection of medians", "Intersection of altitudes", "Intersection of angle bisectors", "Intersection of perpendicular bisectors"], right_answer: "Intersection of medians" }
],
// hard
[
  { question: "What is the derivative of ln(x) with respect to x for x>0?", choices: ["1/x", "ln(x)", "x", "e^x"], right_answer: "1/x" },
  { question: "What is the value of the integral ∫_0^1 x^2 dx ?", choices: ["1/2", "1/3", "1/4", "2/3"], right_answer: "1/3" },
  { question: "Which of the following is a necessary and sufficient condition for a square matrix A to be diagonalizable over ℂ?", choices: ["A has n distinct eigenvalues", "det(A)=1", "A is symmetric", "A is nilpotent"], right_answer: "A has n distinct eigenvalues" },
  { question: "What is the sum of the infinite geometric series 3 + 2 + 4/3 + 8/9 + ... ?", choices: ["9", "10", "11", "12"], right_answer: "9" },
  { question: "What is the prime factorization of 2310?", choices: ["2 × 3 × 5 × 7 × 11", "2 × 3 × 5 × 11", "2 × 5 × 7 × 11", "3 × 5 × 7 × 11"], right_answer: "2 × 3 × 5 × 7 × 11" },
  { question: "If f(x)=x^3−3x+1, how many real roots does f have?", choices: ["1", "2", "3", "0"], right_answer: "3" },
  { question: "What is the order of the multiplicative group of a finite field GF(p^n)?", choices: ["p^n − 1", "p^n", "p^n + 1", "p − 1"], right_answer: "p^n − 1" },
  { question: "What is the radius of convergence of the power series ∑_{n=0}∞ n! x^n ?", choices: ["0", "1", "∞", "e"], right_answer: "0" },
  { question: "Which of the following is true for a continuous function f on [a,b]?", choices: ["f attains maximum and minimum on [a,b]", "f is differentiable on [a,b]", "f is monotone", "f has an antiderivative"], right_answer: "f attains maximum and minimum on [a,b]" },
  { question: "What is the characteristic polynomial of a 2×2 matrix [[a,b],[c,d]]?", choices: ["λ^2 − (a+d)λ + (ad−bc)", "λ^2 + (a+d)λ + (ad+bc)", "λ^2 − (ad−bc)λ + (a+d)", "λ^2 − (a−d)λ + (ad+bc)"], right_answer: "λ^2 − (a+d)λ + (ad−bc)" },
  { question: "If p is an odd prime, what is the number of quadratic residues modulo p (excluding 0)?", choices: ["(p−1)/2", "p−1", "(p−1)/4", "(p+1)/2"], right_answer: "(p−1)/2" },
  { question: "What is the Laplace transform of f(t)=1 (for t≥0)?", choices: ["1/s", "s", "e^{-s}", "1"], right_answer: "1/s" },
  { question: "Which matrix property ensures all eigenvalues are real?", choices: ["Symmetric (A = A^T)", "Skew-symmetric", "Orthogonal", "Upper triangular"], right_answer: "Symmetric (A = A^T)" },
  { question: "What is Euler's formula for complex exponentials?", choices: ["e^{iθ} = cos θ + i sin θ", "e^{iθ} = cosh θ + i sinh θ", "e^{θ} = cos θ + sin θ", "ln(e^{iθ}) = i cos θ"], right_answer: "e^{iθ} = cos θ + i sin θ" },
  { question: "What is the solution to the differential equation y' = ky where k is constant and y(0)=y0?", choices: ["y = y0 e^{kt}", "y = y0 + kt", "y = ky0 t", "y = y0 e^{-kt}"], right_answer: "y = y0 e^{kt}" },
  { question: "If A is orthogonal (A^T A = I), what is |det(A)| ?", choices: ["1", "0", "det(A)", "−1"], right_answer: "1" },
  { question: "Which function is nowhere differentiable but continuous (classical example)?", choices: ["Weierstrass function", "e^x", "sin x", "x^2"], right_answer: "Weierstrass function" },
  { question: "What is the derivative of arctan(x)?", choices: ["1/(1+x^2)", "1/(1−x^2)", "1/√(1−x^2)", "ln(1+x)"], right_answer: "1/(1+x^2)" },
  { question: "What is the binomial coefficient C(20,10) approximately (choose the best)?", choices: ["~1.84×10^5", "~1.84×10^6", "~1.84×10^7", "~1.84×10^8"], right_answer: "~1.84×10^5" },
  { question: "Which statement is true: every subgroup of a cyclic group is ...?", choices: ["cyclic", "abelian only", "simple", "finite"], right_answer: "cyclic" },
  { question: "What is the Fourier series coefficient a_0 for an even 2π-periodic function f(x)?", choices: ["(1/π)∫_{0}^{π} f(x) dx × 2", "(1/π)∫_{0}^{π} f(x) dx", "0", "∫_{−π}^{π} f(x) dx"], right_answer: "(1/π)∫_{0}^{π} f(x) dx × 2" },
  { question: "What is the minimal polynomial of a 2×2 Jordan block with eigenvalue λ?", choices: ["(x−λ)^2", "(x−λ)", "(x−λ)^3", "x−λ"], right_answer: "(x−λ)^2" },
  { question: "Which of these series converges?", choices: ["∑ 1/n^2", "∑ 1/n", "∑ 1/√n", "∑ 1"], right_answer: "∑ 1/n^2" },
  { question: "What is the greatest integer less than π (⌊π⌋)?", choices: ["3", "2", "4", "5"], right_answer: "3" },
  { question: "Which of the following is a primitive root modulo 7?", choices: ["3", "2", "4", "6"], right_answer: "3" },
  { question: "What is the determinant of a 3×3 identity matrix?", choices: ["1", "0", "3", "−1"], right_answer: "1" },
  { question: "What is the Maclaurin series first nonzero term of sin(x)?", choices: ["x", "x^2/2", "1", "x^3/6"], right_answer: "x" },
  { question: "If f is continuous and ∫_a^b f(x)g(x) dx = 0 for all continuous g, what can be said about f?", choices: ["f = 0 almost everywhere", "f is positive", "f is negative", "f is periodic"], right_answer: "f = 0 almost everywhere" },
  { question: "Which inequality relates arithmetic and geometric means for positive numbers?", choices: ["AM ≥ GM", "AM ≤ GM", "AM = GM always", "AM × GM = 1"], right_answer: "AM ≥ GM" },
  { question: "What is the order of the group S_3 (symmetric group on 3 letters)?", choices: ["6", "3", "9", "4"], right_answer: "6" },
  { question: "What is the integral ∫ e^{ax} dx ?", choices: ["(1/a) e^{ax} + C", "a e^{ax} + C", "e^{ax} + C", "ln|ax| + C"], right_answer: "(1/a) e^{ax} + C" },
  { question: "Which of these is not a field?", choices: ["Z (integers)", "Q (rationals)", "R (reals)", "F_p (finite field)"], right_answer: "Z (integers)" },
  { question: "What is the residue of 1/(z−a) at z=a?", choices: ["1", "0", "a", "−1"], right_answer: "1" },
  { question: "Which condition ensures uniform convergence of a series of functions on a set?", choices: ["Weierstrass M-test (bounded by summable M_n)", "Pointwise boundedness", "Each function continuous", "Monotone decreasing terms"], right_answer: "Weierstrass M-test (bounded by summable M_n)" },
  { question: "What is the eigenvalues sum of matrix [[2,1],[1,3]] equal to?", choices: ["Trace = 5", "Determinant = 5", "0", "Product = 5"], right_answer: "Trace = 5" },
  { question: "Which theorem guarantees a unique solution to y'=f(x,y) with initial condition y(x0)=y0 if f is Lipschitz in y?", choices: ["Picard–Lindelöf (Existence and Uniqueness)","Mean Value Theorem","Intermediate Value Theorem","Green's Theorem"], right_answer: "Picard–Lindelöf (Existence and Uniqueness)" },
  { question: "What is the Möbius function μ(n) value when n is squarefree with an even number of prime factors?", choices: ["1", "−1", "0", "2"], right_answer: "1" },
  { question: "Which is the correct solution space dimension of the homogeneous system Ax=0 for an n×n matrix of rank r?", choices: ["n−r", "r", "n", "0"], right_answer: "n−r" },
  { question: "What is the Gaussian integral ∫_{−∞}^{∞} e^{−x^2} dx ?", choices: ["√π", "π", "1", "0"], right_answer: "√π" },
  { question: "Which of these is a convex function on ℝ?", choices: ["x^2", "sin x", "x^3", "ln x (for x>0)"], right_answer: "x^2" },
  { question: "What is the minimal positive solution to x^2 ≡ 1 (mod p) for odd prime p besides 1?", choices: ["p−1", "2", "−1 mod p", "No other solution"], right_answer: "p−1" },
  { question: "Which test decides convergence of ∑ a_n where a_n positive and comparable to 1/n using exponent p?", choices: ["p-series test", "Alternating series test", "Ratio test only", "Root test only"], right_answer: "p-series test" },
  { question: "What is the volume of the unit n-ball in high dimensions asymptotically (as n→∞)?", choices: ["→0", "→∞", "→1", "oscillates"], right_answer: "→0" },
  { question: "Which is a primitive nth root of unity in complex numbers?", choices: ["e^{2π i / n}", "1", "0", "e^{π i / n}"], right_answer: "e^{2π i / n}" },
  { question: "What is the convolution f*g(t) for integrable functions defined as?", choices: ["∫_{−∞}^{∞} f(τ) g(t−τ) dτ", "f(t)g(t)", "∫ f(t) dt ∫ g(t) dt", "f'(t) g'(t)"], right_answer: "∫_{−∞}^{∞} f(τ) g(t−τ) dτ" },
  { question: "Which of these sets is compact in ℝ^n?", choices: ["Closed and bounded set (Heine–Borel)", "Open and bounded set", "Closed but unbounded set", "Open and unbounded set"], right_answer: "Closed and bounded set (Heine–Borel)" },
  { question: "What is the rank of the matrix [[1,2,3],[2,4,6],[1,0,−1]]?", choices: ["2", "1", "3", "0"], right_answer: "2" },
  { question: "Which of these sequences converges to e (definition)?", choices: ["(1 + 1/n)^n", "n!", "n^n", "n/(n+1)"], right_answer: "(1 + 1/n)^n" },
  { question: "If det(A)=0, which statement is true?", choices: ["A is singular (not invertible)", "A is orthogonal", "A has full rank", "A is diagonalizable"], right_answer: "A is singular (not invertible)" },
  { question: "Which integral gives the area inside a polar curve r(θ)?", choices: ["(1/2)∫ r(θ)^2 dθ", "∫ r(θ) dθ", "∫ r(θ)^2 dθ", "∫ √(r(θ)) dθ"], right_answer: "(1/2)∫ r(θ)^2 dθ" },
  { question: "What is the Galois group of x^2 − 2 over Q?", choices: ["C2 (order 2)", "S2 (order 2)", "Trivial", "C3"], right_answer: "C2 (order 2)" },
  { question: "Which distribution has memoryless property in discrete case?", choices: ["Geometric distribution", "Binomial distribution", "Poisson distribution", "Uniform discrete"], right_answer: "Geometric distribution" },
  { question: "Which inequality is used in probability to bound P(X ≥ a) with E[X]?", choices: ["Markov's inequality", "Chebyshev's inequality", "Jensen's inequality", "Cauchy-Schwarz"], right_answer: "Markov's inequality" },
  { question: "What is the curl of a gradient field ∇×(∇φ) equal to?", choices: ["0 (zero vector)", "∇φ", "φ", "Undefined"], right_answer: "0 (zero vector)" },
  { question: "Which of these is a necessary condition for differentiability of a function of two variables at a point?", choices: ["Partial derivatives exist and are continuous", "Partial derivatives exist only", "Function is bounded", "Function is discontinuous"], right_answer: "Partial derivatives exist and are continuous" },
  { question: "Which matrix exponential solves x' = Ax with x(0)=x0 ?", choices: ["x(t)=e^{tA} x0", "x(t)=At x0", "x(t)=A^t x0", "x(t)=e^{x0 A}"], right_answer: "x(t)=e^{tA} x0" },
  { question: "What is the Möbius inversion used for in number theory?", choices: ["Recover f from g when g(n)=∑_{d|n} f(d)", "Factor large numbers", "Compute integrals", "Solve PDEs"], right_answer: "Recover f from g when g(n)=∑_{d|n} f(d)" },
  { question: "Which test is most useful to determine absolute convergence of ∑ a_n?", choices: ["Ratio test", "Integral test", "Comparison test only", "Alternating series test"], right_answer: "Ratio test" },
  { question: "What is the principal value of ∫_{−∞}^{∞} 1/x dx (Cauchy principal value)?", choices: ["0", "∞", "Undefined", "1"], right_answer: "0" },
  { question: "Which function space contains square-integrable functions?", choices: ["L^2 space", "C^0 space", "L^1 only", "C^1 only"], right_answer: "L^2 space" },
  { question: "What is Sylow's theorem about finite groups primarily concerned with?", choices: ["Existence and conjugacy of p-subgroups", "Commutativity", "Normal subgroups only", "Infinite groups"], right_answer: "Existence and conjugacy of p-subgroups" },
  { question: "Which of these is a non-measurable set in standard construction?", choices: ["Vitali set (using axiom of choice)", "Closed interval [0,1]", "Finite set", "Countable set"], right_answer: "Vitali set (using axiom of choice)" },
  { question: "What is the expected value of a Poisson(λ) distribution?", choices: ["λ", "√λ", "λ^2", "1/λ"], right_answer: "λ" },
  { question: "What is the multiplicative order of 2 modulo 7?", choices: ["3", "6", "7", "2"], right_answer: "3" },
  { question: "Which transform converts convolution to multiplication?", choices: ["Fourier transform", "Derivative", "Integral", "Laplace transform (also)"], right_answer: "Fourier transform" },
  { question: "Which space is complete with respect to the L^2 norm?", choices: ["Hilbert space L^2", "C_c (compact support) functions", "Continuous functions with sup norm only", "Polynomial space"], right_answer: "Hilbert space L^2" },
  { question: "What is the spectral radius of a matrix A?", choices: ["Maximum absolute value of eigenvalues", "Sum of eigenvalues", "Product of eigenvalues", "Trace"], right_answer: "Maximum absolute value of eigenvalues" },
  { question: "Which method finds roots of nonlinear equations using tangent lines?", choices: ["Newton–Raphson method", "Bisection method", "Secant method", "Fixed point iteration"], right_answer: "Newton–Raphson method" },
  { question: "What is the Euler characteristic χ of a sphere?", choices: ["2", "0", "1", "−2"], right_answer: "2" },
  { question: "Which polynomial is irreducible over Q: x^2 − 2 or x^2 − 1?", choices: ["x^2 − 2", "x^2 − 1", "Both", "Neither"], right_answer: "x^2 − 2" },
  { question: "What is the minimal degree of a nonzero polynomial that annihilates a nilpotent n×n matrix N (N^k=0)?", choices: ["k where N^k=0 (≤n)", "n^2", "1", "n!"], right_answer: "k where N^k=0 (≤n)" },
  { question: "Which is true for analytic functions on a connected open set: if f' = 0 everywhere then ...?", choices: ["f is constant", "f is injective", "f has poles", "f is unbounded"], right_answer: "f is constant" },
  { question: "What is the determinant of a rotation matrix in ℝ^2 by angle θ?", choices: ["1", "−1", "0", "cos θ"], right_answer: "1" },
  { question: "Which prime is a Fermat prime among these?", choices: ["3", "5", "17", "11"], right_answer: "17" },
  { question: "What is the condition number of a matrix related to?", choices: ["Sensitivity of solution to perturbations", "Rank only", "Determinant sign", "Eigenvectors count"], right_answer: "Sensitivity of solution to perturbations" },
  { question: "Which property defines a Banach space?", choices: ["Complete normed vector space", "Inner product space", "Metric space only", "Compactness"], right_answer: "Complete normed vector space" },
  { question: "What is the number of derangements (permutations with no fixed points) of n elements asymptotically close to?", choices: ["n!/e", "n!/2", "n!/(log n)", "n!"], right_answer: "n!/e" },
  { question: "Which is true about simple connectedness of plane domains: complement of a point in ℝ^2 is ...?", choices: ["Not simply connected", "Simply connected", "Compact", "Disconnected"], right_answer: "Not simply connected" },
  { question: "What is Sturm-Liouville theory primarily concerned with?", choices: ["Eigenvalue problems for second-order differential operators", "Integrals only", "Group theory", "Probability theory"], right_answer: "Eigenvalue problems for second-order differential operators" },
  { question: "Which of these is a complete set of residues mod p (prime)?", choices: ["0,1,2,...,p−1", "1,2,...,p", "1,3,5,...", "Only primes"], right_answer: "0,1,2,...,p−1" },
  { question: "What is the minimal polynomial of cos(2π/7) over Q degree?", choices: ["3", "6", "7", "2"], right_answer: "3" },
  { question: "Which method is used to solve linear least squares problems?", choices: ["Normal equations / QR decomposition", "Newton's method", "Euler's method", "Simpson's rule"], right_answer: "Normal equations / QR decomposition" },
  { question: "What is the primary content of Riemann mapping theorem?", choices: ["Any nonempty simply connected proper open subset of C is conformally equivalent to the unit disk", "All functions are integrable", "All domains are convex", "All maps are linear"], right_answer: "Any nonempty simply connected proper open subset of C is conformally equivalent to the unit disk" },
  { question: "Which concept measures 'distance' between probability distributions (one example)?", choices: ["Kullback–Leibler divergence", "Determinant", "Rank", "Trace"], right_answer: "Kullback–Leibler divergence" },
  { question: "What is the Möbius function μ(p^2) for prime p?", choices: ["0", "1", "−1", "p"], right_answer: "0" },
  { question: "Which sequence is dense in the unit circle: {e^{2π i n α}} when α is ...?", choices: ["Irrational", "Rational", "Integer", "Zero"], right_answer: "Irrational" },
  { question: "What is the value of ζ(2) (Riemann zeta at 2)?", choices: ["π^2/6", "π^2/4", "1", "ln 2"], right_answer: "π^2/6" }
]
]