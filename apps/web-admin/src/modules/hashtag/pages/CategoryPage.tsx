import { Main } from "@/layouts/components/main";
import HashtagProvider from "../contexts/Provider";
import HashtagTable from "../components/Table";
import { HashtagDialogs } from "../components/Dialogs";
import { HashtagPrimaryButtons } from "../components/PrimaryButtons";

const HashtagPage = () => {
    return (
        <HashtagProvider>
            <Main>
                <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Hashtag Management</h2>
                        <p className="text-muted-foreground">
                            Manage all hashtags across the platform.
                        </p>
                    </div>
                    <HashtagPrimaryButtons />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <HashtagTable />
                    </div>
                </div>
                <HashtagDialogs />
            </Main>
        </HashtagProvider>
    );
};

export default HashtagPage;
