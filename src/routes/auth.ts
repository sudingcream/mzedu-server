import { Router, Request, Response } from "express";

const router = Router();
 
const kakaoTokenStore: {
  accessToken: string;
  createdAt: Date;
}[] = [];

router.post("/kakao", (req: Request, res: Response) => {
  const { accessToken } = req.body;

  if (!accessToken) {
    return res.status(400).json({
      message: "accessToken is required",
    });
  }

  kakaoTokenStore.push({
    accessToken,
    createdAt: new Date(),
  });

  console.log("✅ Kakao token saved:", accessToken);

  return res.status(200).json({
    message: "Kakao login success",
    userId: kakaoTokenStore.length,
  });
});

export default router;
