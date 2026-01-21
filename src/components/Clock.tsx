"use client";

import { format } from "date-fns";
import { useEffect, useState } from "react";
import { SlidingNumber } from "./shadcnui/sliding-number";


const Clock = () => {
	const [hour, setHours] = useState(parseInt("00"));
	const [miniute, setMiniute] = useState(parseInt("00"));
	const [second, setSecond] = useState(parseInt("00"));
	const [meridium, setMeridum] = useState("xx");
	const [date, setDate] = useState(format(new Date(), "eeee, dd LLLL yyyy"));

	useEffect(() => {
		const interval = setInterval(() => {
			setHours(parseInt(format(new Date(), "hh")));
			setMiniute(parseInt(format(new Date(), "mm")));
			setSecond(parseInt(format(new Date(), "ss")));
			setMeridum(format(new Date(), "a"));

			setDate(format(new Date(), "eeee, dd LLLL yyyy"));
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div className="space-y-4">
			<div className="flex items-center gap-1 font-mono text-9xl">
				<SlidingNumber
					value={hour}
					padStart={true}
				/>
				<span className="animate-pulse">:</span>

				<SlidingNumber
					value={miniute}
					padStart={true}
				/>
				<span className="animate-pulse">:</span>

				<SlidingNumber
					value={second}
					padStart={true}
				/>

				<span className="ms-2">{meridium}</span>
			</div>

			<div className="text-center text-6xl">{date}</div>
		</div>
	);
};

export default Clock;