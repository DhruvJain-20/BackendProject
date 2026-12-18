const asyncHandler = (requestHandler) => {
    return (req,res,next) => {
        Promise.resolve(requestHandler(req,res,next)).
        catch((err)=>next(err))
    }
}
// const asyncHandler = (fn) =>{return (req,res,next) => {
//     try {
//         fn(req,res,next)
//     } catch(err) {
//         res.status(err.status || 500).json({
//             success:false,
//             message:err.message
//         })
//     }
// }}

export {asyncHandler}
