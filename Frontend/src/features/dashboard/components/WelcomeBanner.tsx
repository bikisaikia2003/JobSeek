import Button from "../../../components/ui/Button";
import { ArrowRight } from "lucide-react";

interface WelcomeBannerProps {
  userName: string;
}

export default function WelcomeBanner({
  userName,
}: WelcomeBannerProps) {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 p-8 text-white shadow-xl">

      {/* Banner Content */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

        {/* Left Section */}
        <div>

          <p className="text-sm uppercase tracking-widest opacity-80">
            Welcome Back
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Hi {userName} 👋
          </h1>

          {/* <p className="mt-4 max-w-2xl text-blue-100 leading-7">
            You're now <strong>22%</strong> closer to your target role.
            Continue learning, improving your skills, and tracking your
            career roadmap.
          </p> */}

        </div>

        {/* Right Section */}
        <Button
          size="lg"
          className="bg-blue-500 text-white hover:bg-blue-600 hover:text-white transition-colors duration-300"
        >
          View Career Path

          <ArrowRight
            size={18}
            className="ml-2"
          />

        </Button>

      </div>

    </section>
  );
}