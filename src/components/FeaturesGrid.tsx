import Image from "next/image";
import money from "@/public/assets/icons/money.svg";
import fastdelivery from "@/public/assets/icons/fastdelivery.svg";
import lock from "@/public/assets/icons/lock.svg";
import phone from "@/public/assets/icons/phone.svg";

const features = [
    { icon: fastdelivery, title: "Free Shipping", description: "Order above $200" },
    { icon: money, title: "Money-back", description: "30 days guarantee" },
    { icon: lock, title: "Secure Payments", description: "Secured by Stripe" },
    { icon: phone, title: "24/7 Support", description: "Phone and Email support" },
];

export default function FeaturesGrid() {
    return (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
                {features.map((item, index) => (
                    <div key={index} className="bg-neutral-02 p-6 flex justify-center items-start flex-col gap-3 rounded-xl">
                        <Image src={item.icon} alt={item.title} />
                        <p className="text-[20px] font-semibold">{item.title}</p>
                        <p className="text-[14px] text-neutral-04">{item.description}</p>
                    </div>
                ))}
            </section>
    );
}