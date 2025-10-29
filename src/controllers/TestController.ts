import {RequestHandler} from "express";

export const testMethod: RequestHandler = async (req: any, res) => {
    try {
        return res.status(200).json({
            message: "Success"
        });
    }catch (e) {
        console.log(e);
        return res.status(500).json({
            message: "Something went wrong!"
        });
    }
}