import { MongoClient } from "mongodb";
import express, { json } from 'express';
import e from "express";
export const bootstrap =async ()=>{

const app = express();
app.use(express.json());
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'assignmentpart8';
  await client.connect();
  
  
//1-Create an explicit collection named “books” with a validation rule to ensure that each

//   app.post('/collection/books',async (req,res)=>{
//     let createbook=await client.db(dbName).createCollection('books',{
//         validator:{ 
//             $jsonSchema:{
//                 bsonType:'object',
//                 required:['title'],
//                 properties:{
//                     title:{
//                         bsonType:'string',
//                         description:'must be a string and is required'
//                     }
//                 }
//             }
//          }  
             
// })
//            res.send("books collection created")
//   })
//_______________________________________________________________________________________________
//2-Create an implicit collection by inserting data directly into a new collection named
// app.post('/collection/authors',async(req,res)=>{

//    let data= await client.db(dbName).collection('authors').insertOne({
//         name:"authors1",
//         nationality:"british"
//     })
// if(data.acknowledged){
//    res.send(data)
// }    else{
// res.send("authors collection was not created");    
// }
// })
//________________________________________________________________________________________________________
//3-3. Create a capped collection named “logs” with a size limit of 1MB. (0.5 Grade)
// app.post('/collection/logs/capped',async(req,res)=>{
// try {
//     let data= await client.db(dbName).createCollection('logs',{
//     capped:true,
//     size:1024 *1024,
// })
//       return res.send("capped collection created");
// } catch (error) {
//     res.send(error)
// }
// })

//____________________________________________________________________________________________
//4-Create an index on the books collection for the title field. (0.5 Grade)
// app.post('/collection/books/index', async(req,res)=>{
//     try {
//         let index=await client.db(dbName).collection('books').createIndex({
//             title:1
//         })
//         res.send({
//   message: "Index created successfully",
//   index
// });
//     } catch (error) {
//         res.send(error)  
//     }
// })
//_______________________________________________________________________________________________
//5-5. Insert one document into the books collection. (0.5 Grade)
app.post('/books', async (req, res) => {
  try {
    const { title, author, year, genres } = req.body;
    const addbook = await client.db(dbName)
      .collection('books')
      .insertOne({ title, author, year, genres });
    if (addbook.acknowledged) {
      return res.json({
        message: "Book added successfully",
        data: addbook
      });
      }
    res.json("Failed to add book");
  } catch (err) {
    res.json(err.message);
  }
});
//____________________________________________________________________________
//6-Insert multiple documents into the books collection with at least three records. (0.5 Grade)
app.post('/books/batch',async(req,res)=>{
    let data = req.body;
let addthree=await client.db(dbName).collection('books').insertMany(data)
if(addthree.acknowledged){
  res.json({message:  " the inserting is done",addthree  })
}
else{
  res.json({message:" there is errer when inserting"
  })
}

})
//____________________________________________________________________
//7-Insert a new log into the logs collection.
app.post('/logs',async(req,res)=>{
let {action}=req.body;
let addlogs=await client.db(dbName).collection('logs').insertOne({action});
if(addlogs.acknowledged){
  res.json({message:"the insert logs is done ",addlogs})
}
else{
  res.json({message:" the insert is failed"})
}
})
//_______________________________________________________________________
//8- Update the book with title “Future” change the year to be 2022. (0.5 Grade)

app.patch('/books/Future', async (req, res) => {
  try {
    const data = await client.db(dbName).collection('books').findOneAndUpdate(
        { title: "Future" },         
        { $set: { year: 2022 } },   
        { returnDocument: "after" } 
      );
    res.json({
      message: "Book updated successfully",data  });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//_________________________________________________________

//9-9. Find a Book with title “Brave New World”. (0.5 Grade) 
app.get('/books/title',async(req,res)=>{
  let { title } = req.query;  
  let data = await client.db(dbName).collection('books').find({title:title}).toArray()
  console.log(data);
  
  if(data.length>0){
    res.json({message:"there is title",data})
  }
  else{
    res.json({ message: "no book found with this title" });
  }
})
//__________________________________________________________
//10. Find all books published between 1990 and 2010. (0.5 Grade)  ملحوظه بس  اعتقد في غلطه ف الكويز علشان مكتوب فيه ان يطلع الناتج منهم 2020 ودا مينفعش
app.get('/books/year',async(req,res)=>{
let {year}=req.query
  let { from, to } = req.query;

  let getdata= await client.db(dbName).collection('books').find({year:{$gte: Number(from),
        $lte: Number(to)
}}).toArray()
  if(getdata.length>0){
    res.json({message:'the data result',getdata})
  }
  else{
    res.json({message:'there is no data result'})
  }
})
//____________________________________________________________________________________
//11-11. Find books where the genre includes "Science Fiction".(0.5 Grade) 
app.get('/books/genre',async(req,res)=>{
  let{genre

  }=req.query
  console.log(genre);
  let getdata= await client.db(dbName).collection('books').find({genres:{$in:[genre]}}).toArray()
  if(getdata.length>0){
    res.json({message:'the data is comming ',getdata})
  }else{
    console.log({message:"there is no reult"});
    
  }
})
//______________________________________________________________________________________________
//12. Skip the first two books, limit the results to the next three, sorted by year in descending 
app.get('/books/skip-limit',async(req,res)=>{

  
  let getdata= await client.db(dbName).collection('books').find().sort({year:-1}).skip(2).limit(3).toArray()
  if(getdata.length>0 ){
    res.json({message:'the data is comming ',getdata})
  }else{
res.json({message:"there is no data"})    
  }
})
//________________________________________________________________________________________________
//13_13. Find books where the year field stored as an integer. (0.5 Grade) 
app.get('/books/year-integer',async(req,res)=>{
  
  let getdata= await client.db(dbName).collection('books').find({year:{$type:16}}).toArray()
  console.log(getdata);
  
  if(getdata.length>0){
    res.json({message:'the data is comming ',getdata})
  }else{
res.json({message:"there is no data"})    
  }
})

//________________________________________________________________________________________________
//14. Find all books where the genres field does not include any of the genres "Horror" or Science Fiction". 

app.get('/books/exclude-genres',async(req,res)=>{
  
  let getdata= await client.db(dbName).collection('books').find({genres:{$nin:["Horror","Science Fiction"]}}).toArray()
  console.log(getdata);
  
  if(getdata.length>0){
    res.json({message:'the data is comming ',getdata})
  }else{
res.json({message:"there is no data"})    
  }
})
//_________________________________________________________________________________________________________
//15. Delete all books published before 2000. (0.5 Grade) 
app.get('/books/before-year', async (req, res) => {
  let { year } = req.query;

  let result = await client
    .db(dbName)
    .collection('books')
    .deleteMany({
      year: { $lt: Number(year) }
    });

  if (result.deletedCount > 0) {
    res.json({
      message: "deleted using GET (not recommended)",
      deletedCount: result.deletedCount
    });
  } else {
    res.json({ message: "no books found to delete" });
  }
});
//___________________________________________________
//16Using aggregation Functions, Filter books published after 2000 and sort them by year 
app.get('/books/aggregate1', async (req, res) => {

  let data = await client
    .db(dbName)
    .collection('books')
    .aggregate([
      {
        $match: { year: { $gt: 2000 } } 
      },
      {
        $sort: { year: -1 } 
      }
    ])
    .toArray();
  if (data.length > 0) {
    res.json({ message: "data coming", data });
  } else {
    res.json({ message: "no books found" });
  }
});
//_________________________________________________________________________________________
//17
app.get('/books/aggregate2', async (req, res) => {

  let data = await client
    .db(dbName)
    .collection('books')
    .aggregate([
      {
        $match: {
          year: { $gt: 2000 } 
        }
      },
      {
        $project: {
          _id: 0,        
          title: 1,
          author: 1,
          year: 1
        }
      }
    ])
    .toArray();
  if (data.length > 0) {
    res.json({ message: "data coming", data });
  } else {
    res.json({ message: "no books found" });
  }
});
//18 Using aggregation functions, break an array of genres into separate documents.

app.get('/books/aggregate3', async (req, res) => {

  let getdata = await client
    .db(dbName)
    .collection('books')
    .aggregate([
      {
        $unwind: "$genres" 
      },
      {
        $project: {
          _id: 0,
          title: 1,
          genres: 1
        }
      }
    ])
    .toArray();

  if (getdata.length > 0) {
    res.json({ message: 'the data is comming ', getdata })
  } else {
    res.json({ message: "there is no data" })
  }
});

//_______________________________________________________________________
//19 Using aggregation functions, Join the books collection with the logs collection.

app.get('/books/aggregate4', async (req, res) => {

  let getdata = await client
    .db(dbName)
    .collection('logs') 
    .aggregate([
      {
        $lookup: {
          from: "books",       
          localField: "bookId", 
          foreignField: "_id",  
          as: "book_details"  
        }
      }
    ])
    .toArray();

  if (getdata.length > 0) {
    res.json({ message: 'the data is comming ', getdata })
  } else {
    res.json({ message: "there is no data" })
  }
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
})  
}