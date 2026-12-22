import Head from "next/head";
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

const APP_STORE_URL = "https://apps.apple.com/us/app/curzi/id6835709073";

const shots = "/apps/curzi";
const label = "text-blue-700";

export default function Curzi() {
	return (
		<AppPage>
			<Head>
				{appMeta({
					title: "Curzi: currency converter, growth and mortgage calculators",
					description:
						"Your currencies in one list: type an amount and every row updates. Plus growth, withdrawal and mortgage calculators. Free, with no account and no ads.",
					path: "/apps/curzi",
					icon: `${shots}/icon.png`,
					themeColor: "#1F6FEB",
				})}
			</Head>

			<Hero
				icon={`${shots}/icon.png`}
				name="Curzi"
				title="The currency converter the way it used to feel."
				details="For iPhone and iPad, iOS 17 or later. Free, with no in-app purchases."
				store={<StoreLink url={APP_STORE_URL} />}
				shot={{
					src: `${shots}/currencies.webp`,
					alt: "Curzi’s Currency tab: US dollars, pounds, euros, Canadian dollars, Philippine pesos and Fijian dollars in one list, each with its amount and its rate against the dollar.",
				}}
			>
				Keep the currencies you actually use in one list. Tap any amount, type,
				and every other currency updates at once. Growth, withdrawal and
				mortgage calculators come with it.
			</Hero>

			<Feature
				label="Currency"
				labelClassName={label}
				title="Type a sum, not just a number."
				flip
				shots={[
					{
						src: `${shots}/currency.webp`,
						alt: "The calculator keypad open under the list, with 200×5 typed into the US dollar amount and every other currency showing the converted result.",
					},
				]}
			>
				<p>
					Amounts are typed on a built-in calculator keypad, so 5×100÷7 goes
					straight into a row and the other currencies follow.
				</p>
				<p>
					Pin a currency to see its rate under every other row. Drag to reorder.
					Rates are mid-market, refreshed daily, and kept on the device so the
					app works offline.
				</p>
			</Feature>

			<Feature
				label="Growth"
				labelClassName={label}
				title="What regular saving comes to."
				shots={[
					{
						src: `${shots}/growth.webp`,
						alt: "The Growth tab: 100,000 at 7% for 20 years with 500 added weekly comes to 1,538,510, of which 918,510 is profit, or 1,035,373 in today’s money.",
					},
					{
						src: `${shots}/growth-chart.webp`,
						alt: "The growth chart: value, contributions and today’s money, by year, over 20 years.",
					},
				]}
			>
				<p>
					Set a starting balance, a return, an addition made weekly to yearly,
					and inflation. Curzi shows the value, what you put in, the profit and
					what it is worth in today’s money, with a chart and a year-by-year
					table.
				</p>
				<p>
					Switch to Withdraw to see how long a balance lasts when you draw it
					down. Save scenarios and compare them side by side.
				</p>
			</Feature>

			<Feature
				label="Mortgage"
				labelClassName={label}
				title="The payment, and what overpaying saves."
				flip
				shots={[
					{
						src: `${shots}/mortgage.webp`,
						alt: "The Mortgage tab: a 400,000 loan at 2,326.42 a month, where 500 extra per payment pays it off 7 years 3 months sooner and saves 96,187 in interest.",
					},
					{
						src: `${shots}/mortgage-chart.webp`,
						alt: "The mortgage chart: the balance falling to zero in 17 years 9 months, with the schedule without overpayments dashed beside it.",
					},
				]}
			>
				<p>
					Enter a price, down payment, rate and amortization. Compounding is
					semi-annual for Canada or monthly for the US, and payments run from
					monthly to accelerated bi-weekly and weekly.
				</p>
				<p>
					You get the payment, the total interest, what you still owe at the end
					of your term, and the time and interest an extra amount per payment or
					a yearly lump sum saves.
				</p>
			</Feature>

			<Closing title="No account, no ads, no tracking.">
				Curzi collects nothing. Your currencies, amounts and saved scenarios
				stay on your device. Exchange rates come from the{" "}
				<a
					href="https://www.exchangerate-api.com"
					className="underline"
					target="_blank"
					rel="noopener noreferrer"
				>
					Exchange Rate API
				</a>{" "}
				and are for information only.
			</Closing>

			<AppFooter>
				<FooterLink href="/curzi/privacy">Privacy policy</FooterLink>
				<FooterLink href="https://github.com/GestionMaktouch/curzi">
					Support
				</FooterLink>
				<FooterLink href="mailto:me@maktouch.com">me@maktouch.com</FooterLink>
			</AppFooter>
		</AppPage>
	);
}
