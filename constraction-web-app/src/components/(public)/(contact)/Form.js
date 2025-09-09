import Button from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const Form = () => {
  return (
    <form className="flex flex-col mt-5">
      <div className="flex flex-col gap-[20px] mb-[20px]">
        <Input type="fullName" placeholder="Full Name" />
        <Input type="email" placeholder="Email" />
        <div className="flex flex-col xl:flex-row gap-[20px]">
          <Input type="phone" placeholder="Phone Number" />

          <Select>
            <SelectTrigger className="w-full rounded-none h-[54px] text-secondary">
              <SelectValue placeholder="Select a service"></SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectValue value="construction">Construction</SelectValue>
                <SelectValue value="renovation">Renovation</SelectValue>
                <SelectValue value="restoration">Restoration</SelectValue>
                <SelectValue value="consulting">Consulting</SelectValue>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* text area */}
      <div className="flex flex-col gap-3">
        <Textarea
          className="h-[180px] resize-none rounded-none"
          placeholder="Enter your message"
        />
        <Button text={"Send Message"} />
      </div>
    </form>
  );
};

export default Form;
