import Head from "next/head";
import { clsx } from "clsx";
import {
	AppFooter,
	AppPage,
	Closing,
	Feature,
	FooterLink,
	Hero,
	StoreLink,
	appMeta,
} from "@/components/AppLanding";

// Event Alarm's App Store page. Empty until the app is released: the page
// says "Coming soon" in the button's place.
const APP_STORE_URL = "";

const shots = "/apps/event-alarm";

// The sum behind an alarm, with the numbers the screenshots show.
const sum = [
	{ value: "6:30 PM", label: "Boxing Class starts" },
	{ sign: "−", value: "27 min", label: "Travel time, by Apple Maps" },
	{ sign: "−", value: "10 min", label: "Time to get ready" },
	{ sign: "=", value: "5:53 PM", label: "The alarm rings", total: true },
];

function LeaveTime() {
	return (
		<section className="grid items-center gap-10 border-t border-gray-200 py-12 md:grid-cols-2 md:gap-16">
			<div>
				<h2 className="text-2xl font-semibold tracking-tight">
					It rings when it is time to leave.
				</h2>
				<p className="mt-4 text-gray-500">
					The alarm is set for the event’s start, minus the travel time, minus
					the time you need to get ready. You see the time to leave beside every
					event.
				</p>
			</div>
			<dl className="rounded-2xl bg-white px-6 py-2 shadow-sm ring-1 ring-gray-900/5">
				{sum.map((row) => (
					<div
						key={row.label}
						className={clsx(
							"flex items-baseline justify-between py-4",
							row.total
								? "border-t-2 border-gray-900"
								: "border-t border-gray-100 first:border-t-0"
						)}
					>
						<dt
							className={clsx(
								row.total ? "font-medium text-gray-900" : "text-gray-500"
							)}
						>
							{row.label}
						</dt>
						<dd
							className={clsx(
								"ml-4 whitespace-nowrap text-lg font-medium",
								row.total ? "text-orange-700" : "text-gray-900"
							)}
							style={{ fontVariantNumeric: "tabular-nums" }}
						>
							{row.sign && (
								<span className="mr-2 font-normal text-gray-400">
									{row.sign}
								</span>
							)}
							{row.value}
						</dd>
					</div>
				))}
			</dl>
		</section>
	);
}

export default function EventAlarm() {
	return (
		<AppPage>
			<Head>
				{appMeta({
					title: "Event Alarm: a real alarm when it is time to leave",
					description:
						"Event Alarm rings a real alarm, one you can snooze, when it is time to leave for a calendar event: the start, minus travel time, minus the time to get ready.",
					path: "/apps/event-alarm",
					icon: `${shots}/icon.png`,
					themeColor: "#FF6B2C",
				})}
			</Head>

			<Hero
				icon={`${shots}/icon.png`}
				name="Event Alarm"
				title="A real alarm when it is time to leave."
				details="For iPhone, iOS 26 or later. US$1.99, with no in-app purchases."
				store={<StoreLink url={APP_STORE_URL} comingSoon />}
				shot={{
					src: `${shots}/events.webp`,
					alt: "Event Alarm’s list of upcoming events. Each event with a location shows when to leave: Boxing Class at 6:30 PM, leave 5:53 PM.",
				}}
			>
				Your calendar tells you when an event starts. Event Alarm tells you when
				to leave for it, with an alarm you can snooze.
			</Hero>

			<LeaveTime />

			<Feature
				title="An alarm, not a banner."
				flip
				shots={[
					{
						src: `${shots}/alarms.webp`,
						alt: "The Alarms view: only the events that will ring, with 13 alarms set over the next two weeks.",
					},
				]}
			>
				<p>
					A calendar alert is a banner you can miss. This rings through silent
					mode and Focus, with Snooze, on your iPhone and on a paired Apple
					Watch.
				</p>
				<p>
					Alarms follow your calendar. Move an event and its alarm moves with
					it, even when the app is closed.
				</p>
			</Feature>

			<Feature
				title="On by itself, off when you say."
				shots={[
					{
						src: `${shots}/event.webp`,
						alt: "An event’s screen: its alarm is on because the event has a location, with a switch for every event in the series.",
					},
				]}
			>
				<p>
					Every event with a location gets an alarm by itself. There is nothing
					to set up for each one.
				</p>
				<p>
					Turn any event on or off, or a whole recurring series at once: your
					boxing class, the gym, the barber. A calendar or a whole account can
					be left out.
				</p>
			</Feature>

			<Feature
				title="Travel time from Apple Maps."
				flip
				shots={[
					{
						src: `${shots}/settings.webp`,
						alt: "Settings: where you leave from, how you get there, the default travel time, the time to get ready, the snooze length and the sound.",
					},
				]}
			>
				<p>
					The estimate runs from where you leave from to the event’s location,
					for the hour you travel. Set a travel time by hand when you know
					better than Maps.
				</p>
				<p>
					You choose how long you need to get ready, how long Snooze lasts, and
					the sound.
				</p>
			</Feature>

			<Closing title="No account, no ads, no tracking.">
				Event Alarm collects nothing, and nothing you do in it is sent to its
				maker. It reads your calendar on your iPhone and never changes an
				event. Travel estimates are asked of Apple Maps.
			</Closing>

			<AppFooter>
				<FooterLink href="/event-alarm">Help</FooterLink>
				<FooterLink href="/event-alarm/privacy">Privacy policy</FooterLink>
				<FooterLink href="mailto:me@maktouch.com">me@maktouch.com</FooterLink>
			</AppFooter>
		</AppPage>
	);
}
