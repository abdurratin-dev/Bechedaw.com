"use client";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";

export function MainNavbarPopover() {
  const [role, setRole] = useState("");
  const { data: session, error } = authClient.useSession();
  const user = session?.user;
  return (
    <>
      <Popover>
        <PopoverTrigger
          render={
            <Button variant="outline" className="w-fit">
              <Avatar>
                <AvatarImage
                  src={user?.image || ""}
                  alt={user?.name}
                  className="grayscale"
                />
                <AvatarFallback>{user?.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
            </Button>
          }
        />
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <Link
              href={`/dashboard/${user?.role === "admin" ? "admin" : user?.sellerStatus === "approved" ? "seller" : "user"}`}
            >
              Dashboard
            </Link>
            <button
              className="bg-amber-700 text-white my-2 p-1"
              onClick={() => {
                authClient.signOut();
              }}
            >
              Signout
            </button>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </>
  );
}
