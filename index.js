const mongoose = require("mongoose");


mongoose.connect("mongodb://localhost:27017/studentdb2")

.then(async () => {
   
    const Student = mongoose.model("student", {
        name: String,
        age: Number,
        city: String
    }, "student");

    
    await Student.deleteMany({});

    
    await Student.insertMany([
        { name: "Manoj", age: 22, city: "Coimbatore" },
        { name: "Ragul", age: 25, city: "Chennai" },
        { name: "Priya", age: 19, city: "Coimbatore" },
        { name: "Karthik", age: 28, city: "Bangalore" },
        { name: "Divya", age: 21, city: "Chennai" },
        { name: "Sneha", age: 18, city: "Hyderabad" },
        { name: "Arun", age: 24, city: "Delhi" },
        { name: "Keerthi", age: 20, city: "Pune" }
    ]);
    console.log("8 Students inserted.");

    const cond1 = await Student.find({ $or: [{ city: "Chennai" }, { age: { $lt: 21 } }] });
    console.log("Chennai OR age < 21:", cond1);

    const cond2 = await Student.find({ city: "Coimbatore", age: { $gte: 22 } });
    console.log("Coimbatore AND age >= 22:", cond2);

    const namesDesc = await Student.find({}, { _id: 0, name: 1 }).sort({ age: -1 });
    console.log("Names sorted by age (DESC):", namesDesc);

    const youngest2 = await Student.find().sort({ age: 1 }).limit(2);
    console.log("Youngest 2 students:", youngest2);

    await Student.updateMany({ city: "Chennai" }, { $set: { city: "Chennai (Tamil Nadu)" } });
    console.log("Updated Chennai students’ city");

    await Student.updateMany({ city: "Coimbatore" }, { $inc: { age: 2 } });
    console.log("Increased age +2 for Coimbatore students");

    await Student.deleteMany({ age: { $gt: 26 } });
    console.log("Deleted students age > 26");

    const finalList = await Student.find({}, { _id: 0, name: 1, city: 1 });
    console.log("Final Student List (name + city only):", finalList);

    await mongoose.disconnect();
})
.catch(err => console.error(err));
