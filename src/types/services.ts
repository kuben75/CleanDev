import React from "react";

export type ServiceId = "strony" | "sklepy" | "portale" | "systemy";

export interface IServices {
    id: ServiceId;
    icon: React.ReactNode;
    title: string;
    short: string;
    description: string;
    modules: string[];
}
