const express=require("express");
const app=express();
const {v4:uuidv4}=require("uuid");
var methodOverride = require('method-override');
app.use(methodOverride('_method'));

//post
app.use(express.urlencoded({extended:true}));

const path=require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public/css")));
app.use(express.static(path.join(__dirname,"/public/js")));
app.use(express.static(path.join(__dirname,"/public/image")));

let posts=[{
    id:uuidv4(),
    name:"Vinisha",
    followers:"235",
    following:"215",
    images:[{

        image:"/1.jpg",
        postid:uuidv4(),
        caption:"Hi,my first post",
        likes:"2000",
        comments:"200",
    },{
        image:"/2.jpg",
        postid:uuidv4(),
        caption:"Hi,my second post",
        likes:"200",
        comments:"200",

    },{
        image:"/3.jpg",
        postid:uuidv4(),
        caption:"Hi,my third post",
        likes:"20000",
        comments:"190",

    }]
    },{
    id:uuidv4(),
    name:"Twinkle",
    followers:"315",
    following:"200",
    image:"",
    likes:"200",
    comments:"210",
    images:[{

        image:"GettyImages-1392155944-83407b1407cc4ed394ae9cc2113ac2a6.jpg",
        postid:uuidv4(),
        caption:"Hi,my first post",
        likes:"2000",
        comments:"200",
    },{
        image:"",
        postid:uuidv4(),
        caption:"Hi,my first post",
        likes:"200",
        comments:"200",

    },{
        image:"",
        postid:uuidv4(),
        caption:"Hi,my first post",
        likes:"20000",
        comments:"190",

    }]

},{
    id:uuidv4(),
    name:"Spoorti",
    followers:"400",
    following:"215",
    image:"",
    likes:"4000",
    comments:"215",
    images:[{

        image:"GettyImages-1392155944-83407b1407cc4ed394ae9cc2113ac2a6.jpg",
        postid:uuidv4(),
        caption:"Hi,my first post",
        likes:"2000",
        comments:"200",
    },{
        image:"",
        postid:uuidv4(),
        caption:"Hi,my second post",
        likes:"200",
        comments:"200",

    },{
        image:"",
        postid:uuidv4(),
        caption:"Hi,my third post",
        likes:"20000",
        comments:"190",

    }]

}];

let port=3000;
app.listen(port,()=>{
   console.log("Listening to requests");
})

app.get("/instagram/:username",(req,res)=>{
    let {username}=req.params;
    let post=posts.find((p)=>username.toLowerCase()==p.name.toLowerCase()
    );
    // res.send("vinisha");
    console.log(post);
    if(post){
       res.render("page.ejs",{post});
    }else{
        res.render("error.ejs")
    }
});
app.get("/:id/edit",(req,res)=>{
    let {id}=req.params;
    let foundPost,username;
    posts.forEach(userPost => {
        let matchedPost=userPost.images.find(img => img.postid === id);
        if(matchedPost){
            foundPost=matchedPost;
            username=userPost.name;
        }
    });

    console.log(username);
    console.log(foundPost);
    res.render("edit.ejs",{foundPost,username});
});

app.patch("/:id/:username/edit", (req, res) => {
    let {id,username}=req.params;
    let foundPost;
    posts.forEach(userPost => {
        let matchedPost=userPost.images.find(img => img.postid === id);
        if(matchedPost){
            foundPost=matchedPost;
        }
    });
    let newCaption=req.body.caption;
    foundPost.caption=newCaption;
    res.redirect(`/instagram/${username}`);
});


app.get("/:id/new",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id==p.id);
    res.render("newpost.ejs",{post});
});

app.post("/id",(req,res)=>{
    let {username,img,caption}=req.body;
    let newid=uuidv4();
    let post=posts.find((p)=>username.toLowerCase()==p.name.toLowerCase());
    post.images.push({image:"/"+img,
        postid:newid,
        caption:caption,
        likes:"200",
        comments:"200"}) ;
    res.redirect(`/instagram/${username}`);
    // console.log(req.body);
});

app.delete("/:id/:pid",(req,res)=>{
    let {id,pid}=req.params;
    let user = posts.find(userPost => userPost.id === id);
    let username=user.name;
    user.images = user.images.filter(img => img.postid !== pid);
    res.redirect(`/instagram/${username}`);
})