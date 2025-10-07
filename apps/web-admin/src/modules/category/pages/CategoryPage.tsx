import { Main } from "@/layouts/components/main";
import CategoryStats from "../components/CategoryStats";
import CategoryProvider from "../contexts/Provider";
import { CategoryDialogs } from "../components/Dialogs";
import { CategoryPrimaryButtons } from "../components/PrimaryButtons";
import CategoryTable from "../components/table";

const CategoryPage = () => {
    return (
        <CategoryProvider>
            <Main>
                <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Category List</h2>
                        <p className="text-muted-foreground">
                            Manage your content categories, Featured settings, and usage statistics here.
                        </p>
                    </div>
                <CategoryPrimaryButtons/>
                </div>
                <CategoryStats />
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <CategoryTable />
                    </div>
                </div>
                <CategoryDialogs/>
            </Main>
        </CategoryProvider>
    );
};

export default CategoryPage;
