"use client";
import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";

export default function DashboardShowcase() {
    return (
        <div className="flex flex-col overflow-hidden bg-neutral-950">
            <ContainerScroll
                titleComponent={
                    <>
                        <h1 className="text-4xl font-semibold text-white">
                            Manage everything from a single <br />
                            <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-blue-500">
                                Dashboard
                            </span>
                        </h1>
                    </>
                }
            >
                <img
                    src="https://aceternity.com/images/products/thumbnails/new/linear.webp"
                    alt="hero"
                    height={720}
                    width={1400}
                    className="mx-auto rounded-2xl object-cover h-full object-left-top"
                    draggable={false}
                />
            </ContainerScroll>
        </div>
    );
}
