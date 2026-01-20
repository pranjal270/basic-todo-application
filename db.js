const { application } = require('express');
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId
mongoose.connect('mongodb+srv://admin:pranjaliscool@cluster0.l5gevdi.mongodb.net/todo-application')


const User = new Schema({
    name: String,
    email: String,
    password: String
})

const Todo = new Schema({
    userId : ObjectId,
    title: String,
    done: String
})

const UserModel = mongoose.model('users', User )
const TodoModel = mongoose.model('todo', Todo)

module.exports = {
    UserModel : UserModel,
    TodoModel : TodoModel
}
