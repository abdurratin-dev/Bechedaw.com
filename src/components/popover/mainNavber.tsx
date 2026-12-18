'use client'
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

export function MainNavbarPopover() {
    const {data : session, error} = authClient.useSession()
    const user = session?.user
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
                <AvatarFallback>{user?.name.slice(0,1)}</AvatarFallback>
              </Avatar>
            </Button>
          }
        />
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>
              Set the dimensions for the layer.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </>
  );
}
