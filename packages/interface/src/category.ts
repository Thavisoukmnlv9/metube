export interface Category {
    id: string;
    name: string;
    image: string | null;
    visibility: "PUBLIC" | "PRIVATE";
    description: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
  }
