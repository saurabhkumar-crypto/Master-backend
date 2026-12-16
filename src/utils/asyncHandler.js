
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err));
    };
};

 export { asyncHandler };


///  ek aur tarika hai try and catch jiska code maine nhi likha hai 




// const registerUser = async (req, res) => {
//     try {
//         const { fullName, email, username, password } = req.body;

//         console.log("Email:", email);

//         return res.status(200).json({
//             success: true,
//             message: "Register route working successfully"
//         });

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// export { registerUser };
