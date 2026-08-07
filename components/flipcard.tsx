"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Zap } from "lucide-react";
import { FunFact } from "@/interfaces/interface";
import { Button } from "./ui/button";
import EditFunFactDialog from "./dialogs/edit-funfact-dialog";
import DeleteFunFactDialog from "./dialogs/delete-funfact-dialog";

export default function FlipCard({ isAdmin, funfact } : { isAdmin: boolean, funfact: FunFact }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      onMouseLeave={() => setIsFlipped(false)}
      onMouseOver={() => setIsFlipped(true)} 
      className="flex flex-col w-90 bg-transparent h-100 p-0"
    >
      <motion.div
        style={{ width: "100%", height: "100%", transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        
        <Card className="absolute flex flex-col gap-10 backface-hidden bg-black w-full h-full items-center justify-center shadow-xl">
          <p className="text-base-primary font-bold text-2xl">DID YOU <span className="text-white text-2xl">KNOW?</span></p>
          <div className="flex flex-col gap-5 text-base-primary font-bold items-center">
            <p className="text-h2">{funfact.id}</p>
          </div>
          <p className="text-gray-400 text-b3 max-w-80">{funfact.title}</p>
        </Card>

        <Card className="absolute flex flex-col gap-5 backface-hidden rotate-y-180 bg-base-primary w-full h-full items-center justify-center text-white shadow-xl">
            <div className="flex text-b1 flex-col gap-5 items-center">
                <p>{funfact.title}</p>
            </div>
            <div className="flex flex-col text-b3 gap-5 max-w-80">
              <p className="text-center">{funfact.desc}</p>
              <div className="flex w-full justify-end">
                <a href={funfact.postUrl} className="flex gap-2 border-b">
                  <p>See Detail</p>
                  <ArrowRight className="text-b3"/>
                </a>
              </div>
            </div>
        </Card>
      </motion.div>

      {isAdmin ? 
        <div className="flex gap-2 mt-2">
            <EditFunFactDialog funFact={funfact}/>
            <DeleteFunFactDialog funFactId={funfact.id} funFactTitle={funfact.title}/>
        </div> : <></>
      }
    </div>
  );
}