const express=require("express");
const mongoose=require("mongoose");
const connectMongoDB=require("./connect");
const app=express();
const PORT=8080;
const URL=require("./models/url");
app.use(express.json());
const urll="mongodb://127.0.0.1:27017/short-url";
connectMongoDB(urll).
then(()=>console.log("connect to mongodb"))
.catch(err=>{
console.log(err);
});
const urlroute=require("./routes/url");
app.use("/url",urlroute);

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId }, // ✅ correct field name
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    { new: true } // optional: returns updated doc
  );

  // ✅ VERY IMPORTANT safety check
  if (!entry) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(entry.redirectURL);
});


app.listen(PORT,()=>{
  console.log(`listening to the port ${PORT}`);
});