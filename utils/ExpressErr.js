class ExpressErr extends Error {
    constructor(status, message) {
        super(message);   // 🔥 THIS FIXES CRASH
        this.status = status;
    }
}
module.exports=ExpressErr;
