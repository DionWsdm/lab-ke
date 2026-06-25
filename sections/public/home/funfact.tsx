"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Zap } from "lucide-react";
import { title } from "process";

function FlipCard({category, title, content}: {category: string, title: string, content: string}) {
  const [isFlipped, setIsFlipped] = useState(false);

  const Icon = Zap;
  const categoryUpperCased = category.toUpperCase();

  return (
    <div
      onMouseLeave={() => setIsFlipped(false)}
      onMouseOver={() => setIsFlipped(true)} 
      className="w-101 bg-transparent h-100 p-0"
    >
      <motion.div
        style={{ width: "100%", height: "100%", transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        
        <Card className="absolute flex flex-col gap-10 backface-hidden bg-black w-full h-full items-center justify-center shadow-xl">
          <p className="text-base-primary font-bold text-2xl">DID YOU <span className="text-white text-2xl">KNOW?</span></p>
          <div className="flex flex-col gap-5 text-base-primary font-bold items-center">
            <Icon className="size-15"/>
            <p className="text-b4">{categoryUpperCased}</p>
          </div>
          <p className="text-gray-400 text-b3 max-w-80">{title}</p>
        </Card>

        <Card className="absolute flex flex-col gap-5 backface-hidden rotate-y-180 bg-red-500 w-full h-full items-center justify-center text-white shadow-xl">
            <div className="flex flex-col gap-5 items-center">
                <Icon className="size-15 font-bold text-b4"/>
                <p>{categoryUpperCased}</p>
            </div>
            <p className="text-b2 max-w-80 text-center">{content}</p>
        </Card>
      </motion.div>
    </div>
  );
}

export default function FunFact()
{
    const funfacts = [
        {
            category: "Efficiency Insights",
            title: "Lorep Ipsum Dolor Sit Amet",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation",
        },
        {
            category: "Efficiency Insights",
            title: "Lorep Ipsum Dolor Sit Amet",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation",
        },
        {
            category: "Efficiency Insights",
            title: "Lorep Ipsum Dolor Sit Amet",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation",
        },
    ]
    return (
        <div className="flex flex-col w-7xl gap-12 mb-20">
            <div>
                <p className="text-h4">Fun Facts</p>
                <p className="text-base-primary">INSIGHTS FROM ENERGY CONVERSION</p>
            </div>
            <div className="flex flex-row gap-10">
                {
                    funfacts.map((funfact, index) => <FlipCard category={funfact.category} title={funfact.title} content={funfact.content} key={index}/>)
                }
            </div>
        </div>
    );
}