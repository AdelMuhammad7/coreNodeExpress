import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const userSchema = new mongoose.Schema({
    name : {
        type: String,
        required: [true , "الاسم مطلوب"],
        trim: true
    },
    email : {
        type : String ,
        required : [true , "البريد الالكترونى مطلوب"],
        unique : [true , "البريد الالكترونى موجود بالفعل"],
        lowercase : true
    },
    password : {
        type : String,
        required : [true , "الرقم السرى مطلوب"],
        minLength: [6 , "ينبغى ان يكون الرقم السرى من 6 ارقام"],
    },
    phone: Number ,
    profileImage: String,
    role: {
        type : String,
        enum : ["user" , "admin"],
        default : "user"
    },
    status : {
        type : Boolean,
        default : true
    }
} , {timestamps: true })


// mongoose query to return url image
const setImageUrl = (doc) => {
  if (doc.profileImage) {
    doc.profileImage = `${process.env.BASE_URL}/${doc.profileImage}`;
  }
  console.log(doc)
};

userSchema.post("init", function (doc) {
  setImageUrl(doc);
});

userSchema.post("save", function (doc) {
  setImageUrl(doc);
});


// middelware from mongoose to hash password
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});


export const UserModel = mongoose.model("User" , userSchema)