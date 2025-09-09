import Img from "../../../assets/logo.svg";
import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
      <Image src={Img} alt="logo" width={230} height={48} />
    </Link>
  );
};

export default Logo;
