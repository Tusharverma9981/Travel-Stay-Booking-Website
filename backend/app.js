if (process.env.NODE_ENV != "production") {
    require("dotenv").config();
}


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session"); 
const MongStore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const cors = require("cors");


const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const userRouter = require("./routes/user.js");


const MONGO_URL = process.env.MONGODB_URL 

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "http://localhost:5173",  // your frontend
  credentials: true
}));
app.use(methodOverride("_method"));



const store = MongStore.create({ 
    mongoUrl: MONGO_URL,
    crypto: {
        secret:"mysupersecretcode",
    },
    touchAfter: 24 * 3600,
});

store.on("error",(e) => {
    console.log("session store error",e);
});

const sessionOptions = {
  store,
  secret: "mysupersecretcode",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
    maxAge: 1000 * 60 * 60 * 24 * 7,
    sameSite: "lax", // ✅ IMPORTANT
    secure: false    // ✅ localhost only
  }
};



app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




app.get("/demouser", async (req,res) =>{
    let fakeUser = new User({
        email:"student@gmail.com",
        username:"delta-student",
    });

    let registereduser = await User.register(fakeUser,"helloworld");
    res.send(registereduser);
});


app.use("/api/listings", listings);
app.use("/api/listings/:id/reviews", reviews);
app.use("/api/auth", userRouter);





app.all("*", (req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});



app.use((err,req,res,next) =>{
    let {statusCode=500,message="somthing went wrong"} = err;
    res.status(statusCode).json({
  success: false,
  message,
});

});

 app.listen(8080,() =>{
    console.log("server is listening to port 8080");
});