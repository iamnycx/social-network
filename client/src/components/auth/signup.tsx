import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import Card from "../card";

export default function Signup({ setActiveCard }: { setActiveCard: Function }) {
  return (
    <div className="flex h-screen items-center">
      <Card>
        <h1
          className="text-2xl mb-8
         text-center font-bold"
        >
          Join Social Network
        </h1>
        <div>
          <Label htmlFor="name" className="mb-2 mt-4">
            Full Name
          </Label>
          <Input id="name" placeholder="i.e. Bruce Wayne" />
          <Label htmlFor="dob" className="mb-2 mt-4">
            Date of Birth
          </Label>
          <Input id="dob" type="date" />
          <Label htmlFor="email" className="mb-2 mt-4">
            Email Address
          </Label>
          <Input
            id="email"
            placeholder="i.e. waynebruce@mail.com"
            type="email"
          />

          <div className="flex gap-4">
            <div>
              <Label htmlFor="password" className="mb-2 mt-4">
                Password
              </Label>
              <Input
                id="password"
                placeholder="secure password"
                type="password"
              />
            </div>
            <div>
              <Label htmlFor="re-password" className="mb-2 mt-4">
                Re-Password
              </Label>
              <Input
                id="re-password"
                placeholder="secure password"
                type="password"
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 mt-8">
            <Button className="w-full">Signup</Button>

            <p className="flex items-center text-sm gap-2">
              <span>Already have account?</span>
              <span
                onClick={() => setActiveCard("login")}
                className="underline cursor-pointer hover:text-primary transition-colors duration-300 ease-in-out"
              >
                Login
              </span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
