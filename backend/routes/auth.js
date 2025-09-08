const express = require('express')
const router = express.Router();
const authModelSchema = require('../models/authModel')
const veryToken = require('../verifyToken')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const seceretKey = "fgjfgig#@!@^%$#$%mnodmddnkmhd"
router.post('/login', async (req, res) => {
    const email = req.body.email
    const password = req.body.password
    await authModelSchema.findOne({ email: email }).then(existUser => {
        console.log('excist user', existUser)
        if (existUser && existUser._id) {
            bcrypt.compare(password, existUser.password, function (err, response) {
                if (response) {

                    const authToken = jwt.sign({ _id: existUser._id, email: existUser.email }, seceretKey, {
                        expiresIn: '1h'
                    })
                    res.json({ status: 'ok', data: { authToken, response, existUser } })
                } else if (!response) {
                    res.json({ status: 'ok', data: { response, existUser } })
                }
            })
        }
    }).catch(err => {
        res.json({ status: 'error', data: 'something went wrong' })
    })
})

router.get('/dashboard', veryToken, async (req, res) => {
    if (req && req.decoded) {
        res.json({ status: 'ok', data: req.decoded })
    } else {
        res.json({ status: 'error', data: 'something went wrong' })
    }
})
router.post('/register', async (req, res) => {
    const registerUserData = {
        username: req.body.username,
        email: req.body.email,
        dob: req.body.dob,
        gender:req.body.gender,
        password: req.body.password,

    }
    const salt = await bcrypt.genSalt(10)
    await bcrypt.hash(req.body.password, salt).then(hashedPassword => {
        if (hashedPassword) {
            console.log('......Hashed Password', hashedPassword)
            registerUserData.password = hashedPassword
        }
    })

    await authModelSchema.create(registerUserData).then(userStoredData => {
        if (userStoredData && userStoredData._id) {
            console.log('user Stored Data', userStoredData)
            res.json({ status: 'ok', data: userStoredData })

        }
    }).catch(err => {
        if (err) {
            res.json({ status: 'error', data: err })
        }
    })
})
module.exports = router