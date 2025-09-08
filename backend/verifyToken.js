const jwt = require('jsonwebtoken')
const seceretKey = "fgjfgig#@!@^%$#$%mnodmddnkmhd"
const verifyToken = (req, res, next) => {
    const token = req.header('authorization')
    console.log('token is ', token)
    if (!token) {
        res.status(403).send("A toen is required")
    } else {
        try {
            const decoded = jwt.verify(token, seceretKey)
            req.decoded = decoded
        } catch{
            res.json({status:"error",data:"somethin went wrong"})
        }
}
return next();

};
module.exports = verifyToken;