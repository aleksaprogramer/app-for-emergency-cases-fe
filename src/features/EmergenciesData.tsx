import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { pb } from "../lib/pb";
import { type Emergency } from "../types/Emergency";
import LoadingMessage from "../components/LoadingMessage";
import { ErrorMessage } from "../components/ErrorMessage";

const EmergenciesData = () => {
    const [dismissed, setDismissed] = useState(false);
    const { data: emergencies, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['emergencies'],
        queryFn: () => pb.collection('emergencies').getFullList<Emergency>({
            sort: '-created',
            expand: 'author'
        })
    });

    if (isLoading) return <LoadingMessage message="Loading emergencies..." />
    if (isError && !dismissed) {
        return <ErrorMessage
        message={error.message}
        onClose={() => setDismissed(true)}
        onRetry={() => {
            setDismissed(false);
            refetch();
        }}
        />
    }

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