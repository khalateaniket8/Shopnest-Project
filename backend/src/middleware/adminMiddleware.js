const admin = async(req, res, next) => {
    if(req.user && req.user.role == 'admin'){
        next();
    } else {
        res.status(403).json({
            message: " Acces Denied , admin only"
        })
    };
};

module.exports = {admin};