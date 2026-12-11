import {Request,Response} from "express";
import bcrypt from "bcryptjs";
import Organization from "../models/organization.model.js";
import generateToken from "../utils/generateToken.js";
export const registerOrganization = async(
    req:Request,
    res:Response
):Promise<void>=>{
    try{
        const{name,email,phone,password,logo,description}=req.body; 
        
        if(!name||!email || !phone||!password){
            res.status(400).json({
                sucess:false,
                message:"Please provide all required fields",
            });
            return;
        }

        // 2. check if organization already exists

        const existingOrganization = await Organization.findOne({
            email:email.toLowerCase().trim(),
        });
         if(existingOrganization){
            res.status(409).json({
                success:false,
                message:"Organization with this email already exists",
            })
            return;
         }

         //3. hash password

         const hashedPassword = await bcrypt.hash(password,12)
                 

         //4. create organization

         const organization = await Organization.create({
            name,
            email,
            phone,
            password:hashedPassword,
            logo,
            description,
         })

         // 5. send response

         res.status(201).json({
            success:true,
             message:"Organization registered succcessfully",
              organization:{
                id:organization._id,
                name:organization.name,
                email:organization.email,
                phone:organization.phone,
              },
         });

    }
    catch(err){
          console.error("Organization registration error:",err);

          res.status(500).json({
            success:false,
            message:"Internal server error"
          })
    }
}


// Organization login
export const loginOrganization = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
      return;
    }

    // 2. Find organization
    // Password is excluded by default in our schema, so explicitly select it.
    const organization = await Organization.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (!organization) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    // 3. Compare passwords
    const isPasswordValid = await bcrypt.compare(
      password,
      organization.password
    );

    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    // 4. Generate JWT
    const token = generateToken(organization._id.toString());

    // 5. Store JWT in HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // 6. Send response
    res.status(200).json({
      success: true,
      message: "Login successful",
      organization: {
        id: organization._id,
        name: organization.name,
        email: organization.email,
      },
    });
  } catch (error) {
    console.error("Organization login error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


export const getCurretnOrganization = async(
    req:Request,
    res:Response
):Promise<void>=>{
    try{
        const organization = await Organization.findById(
        req.organizationId
        );
        if(!organization){
            res.status(404).json({
                success:false,
                message:"Organization not found",
            });
            return;
        }
        res.status(200).json({
            success:true,
            organization:{
                id:organization._id,
                name:organization.name,
                email:organization.email,
                phone:organization.phone,
                logo:organization.logo,
                description:organization.description,

                
            }
        })
    }
    catch(err){
        console.error("Get organization error:", err);

        res.status(500).json({
            success: false,
            message: "Internal server error",
        });

    }
}