import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import Card from "../card";

export default function Login({ setActiveCard }: { setActiveCard: Function }) {
  return (
    <div className="flex h-screen items-center">
      <Card>
        <h1
          className="text-2xl mb-8
            text-center font-bold"
        >
          Login with Your Account
        </h1>
        <div>
          <Label htmlFor="email" className="mb-2 mt-4">
            Email Address
          </Label>
          <Input
            id="email"
            placeholder="i.e. waynebruce@mail.com"
            type="email"
          />

          <Label htmlFor="password" className="mb-2 mt-4">
            Password
          </Label>
          <Input id="password" placeholder="secure password" type="password" />

          <div className="flex flex-col items-center gap-4 mt-8">
            <Button className="w-full">Login</Button>

            <p className="flex items-center text-sm gap-2">
              <span>{"Don't have account?"}</span>
              <span
                onClick={() => setActiveCard("signup")}
                className="underline cursor-pointer hover:text-primary transition-colors duration-300 ease-in-out"
              >
                Create Account
              </span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
