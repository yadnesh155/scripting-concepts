let user = {
  name: "Yadnesh",
  age: 21,
  skill: "Web Development",

  introduce: function () {
    console.log("Hi, I am " + this.name + " and I learn " + this.skill);
  }
};

user.introduce();
