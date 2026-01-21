import Clock from "@/components/Clock";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Home | Nextjs Starter Template",
	description: "Home page of Nextjs Starter Template",
};

const page = () => {
	return (
		<>
			<section className="grid h-[80dvh] place-items-center">
				<div className="rounded-lg p-20 backdrop-blur-sm">
					<Clock/>
				</div>
			</section>
		</>
	);
};

export default page;
