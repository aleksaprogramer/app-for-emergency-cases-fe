import { useQuery } from "@tanstack/react-query";
import { pb } from "../lib/pb";
import { type Emergency } from "../types/Emergency";
import LoadingMessage from "../components/LoadingMessage";

const EmergenciesData = () => {
    const { data: emergencies, isLoading, isError, error } = useQuery({
        queryKey: ['emergencies'],
        queryFn: () => pb.collection('emergencies').getFullList<Emergency>({
            sort: '-created',
            expand: 'author'
        })
    });

    if (isLoading) return <LoadingMessage message="Loading emergencies..." />
    if (isError) return <p>Error: {error.message}</p>

    return (
        <div>
            {emergencies?.map((emergency) => (
                <div key={emergency.id}>
                    <p>{ emergency.description }</p>
                    <p>{ emergency.coordinates.lon }</p>
                    <p>{ emergency.coordinates.lat }</p>
                </div>
            ))}
        </div>
    )
}

export default EmergenciesData;