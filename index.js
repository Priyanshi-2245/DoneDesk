const express = require("express");

const app = express();
const path = require("path");
const port = 3000;
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  fs.readdir(`./files`, function (err, files) {
    res.render("index", { files: files });
  });
});



app.get("/file/:filename", (req, res) => {
  fs.readFile(
    `./files/${req.params.filename}`,
    "utf-8",
    function (err, filedata) {
      res.render("show", {filename:req.params.filename, filedata: filedata});
    },
  );
});

app.get("/edit/:filename", (req, res) => {
 
      res.render("edit", {filename:req.params.filename,});
    
  
});

app.post("/edit", (req, res) => {
  fs.rename(`./files/${req.body.oldtitle}`, `./files/${req.body.newtitle}`, function (err) {
    if (err) {
      console.log(err);
    } else {
      res.redirect("/");
    }
  })
   
});


app.post("/create", (req, res) => {
  fs.writeFile(
    `./files/${req.body.title.split(" ").join("")}.txt`,
    req.body.details,
    function (err) {
      if (err) {
        console.log(err);
      } else {
        res.redirect("/");
      }
    },
  );
});

// app.get("/profile/:username", (req, res) => {
//   res.send(`welcome, ${req.params.username}`);
// });

// app.get("/profile/:username/:age", (req, res) => {
//   // res.send(req.params);
//   res.send(`welcome, ${req.params.username} of age ${req.params.age}`);
// });

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

// fs.writeFile("hey.txt", "hii how are you", function (err) {
//   if (err) console.error(err);
//   else console.log("done");
// });
// fs.appendFile("hey.txt", " badhiya badhiya", function (err) {
//   if (err) console.error(err);
//   else console.log("kiya");
// });
// fs.unlink("hey.txt", function (err) {
//   if (err) console.error(err);
//   else console.log("file removed");
// });
// fs.rm("D:/Backend/FirstBackend/copy", { recursive: true }, function (err) {
//   if (err) console.error(err);
//   else console.log("folder removed");
// });
