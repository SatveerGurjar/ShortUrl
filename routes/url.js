const express=require("express");
const router=express.Router();
const {handleGenerateNewShortURL,handlegetanalytics}=require("../controllers/url");

router.post("/",handleGenerateNewShortURL);
router.get("/analytics/:shortId",handlegetanalytics);
module.exports=router;