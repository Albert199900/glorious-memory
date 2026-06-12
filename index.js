const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Hii inaruhusu server kusoma mafaili yaliyopo ndani ya folda la public
app.use(express.static(path.join(__dirname, 'public')));

// Ukurasa wa nyumbani (Ukiingia tu kwenye link utaona hii)
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
