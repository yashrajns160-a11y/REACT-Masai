import Header from "@/components/Header";
import ServiceItem from "@/components/ServiceItem";
import ServiceList from "@/components/ServiceList";


const Services = () => {
    const AllService = [
        "Web Development",
        "Mobile App Development",
        "Consulting Services",
        "Digital Marketing",
    ];

    return (
        <>
            <Header />
            <div>
                <h1>Our Services</h1>
                <ServiceList>
                    {AllService.map((service) => (
                        <ServiceItem key={service} serviceName={service} />
                    ))}
                </ServiceList>
            </div>
        </>
    )
}
export default Services;