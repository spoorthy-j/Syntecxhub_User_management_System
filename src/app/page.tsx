import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/code-block";
import { UserPlus, Users, Edit, Trash2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <header className="text-center mb-16">
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight text-primary">
            UserVerse API
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            A minimalist RESTful API for user management. This guide provides everything you need to interact with the API using tools like Postman.
          </p>
        </header>

        <section className="mb-16 max-w-3xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Authentication</CardTitle>
              <CardDescription>
                All API endpoints are protected using Basic Authentication.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-2">
                In your API client (e.g., Postman), navigate to the <span className="font-semibold text-primary">Authorization</span> tab for your request and select <span className="font-semibold text-primary">Basic Auth</span>. Use the following credentials:
              </p>
              <div className="my-4 bg-muted p-4 rounded-md border text-sm">
                <div className="flex items-center">
                  <span className="w-24 font-semibold">Username:</span>
                  <code className="font-code bg-background px-2 py-1 rounded">admin</code>
                </div>
                <div className="flex items-center mt-2">
                  <span className="w-24 font-semibold">Password:</span>
                  <code className="font-code bg-background px-2 py-1 rounded">password</code>
                </div>
              </div>
              <p className="mb-2 text-sm text-muted-foreground">
                This will automatically generate the required <code className="font-code bg-secondary px-1 py-0.5 rounded">Authorization</code> header for you, as shown below.
              </p>
              <CodeBlock code={'Authorization: Basic YWRtaW46cGFzc3dvcmQ='} />
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-center mb-8">API Endpoints</h2>
          <Tabs defaultValue="create" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
              <TabsTrigger value="create"><UserPlus className="mr-2 h-4 w-4" />Create</TabsTrigger>
              <TabsTrigger value="read"><Users className="mr-2 h-4 w-4" />Read</TabsTrigger>
              <TabsTrigger value="update"><Edit className="mr-2 h-4 w-4" />Update</TabsTrigger>
              <TabsTrigger value="delete"><Trash2 className="mr-2 h-4 w-4" />Delete</TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Create a New User</CardTitle>
                  <CardDescription as="div" className="!mt-2 flex items-center gap-2">
                    <Badge>POST</Badge>
                    <code className="font-code text-sm">/api/users</code>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Request Body</h4>
                    <CodeBlock code={JSON.stringify({ name: "John Doe", email: "john.doe@example.com" }, null, 2)} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Successful Response (201)</h4>
                    <CodeBlock code={JSON.stringify({ id: "3", name: "John Doe", email: "john.doe@example.com", createdAt: "2024-01-01T00:00:00.000Z", updatedAt: "2024-01-01T00:00:00.000Z" }, null, 2)} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="read" className="mt-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Get All Users</CardTitle>
                  <CardDescription as="div" className="!mt-2 flex items-center gap-2">
                    <Badge variant="secondary">GET</Badge>
                    <code className="font-code text-sm">/api/users</code>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-2">Successful Response (200)</h4>
                  <CodeBlock code={JSON.stringify([{ id: "1", name: "Alice", email: "alice@example.com", createdAt: "...", updatedAt: "..." }, { id: "2", name: "Bob", email: "bob@example.com", createdAt: "...", updatedAt: "..." }], null, 2)} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Get a Single User</CardTitle>
                  <CardDescription as="div" className="!mt-2 flex items-center gap-2">
                    <Badge variant="secondary">GET</Badge>
                    <code className="font-code text-sm">/api/users/{"{userId}"}</code>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-2">Successful Response (200)</h4>
                  <CodeBlock code={JSON.stringify({ id: "1", name: "Alice", email: "alice@example.com", createdAt: "...", updatedAt: "..." }, null, 2)} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="update" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Update an Existing User</CardTitle>
                  <CardDescription as="div" className="!mt-2 flex items-center gap-2">
                    <Badge variant="secondary">PUT</Badge>
                    <code className="font-code text-sm">/api/users/{"{userId}"}</code>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Request Body (Partial update supported)</h4>
                    <CodeBlock code={JSON.stringify({ name: "Alice Smith" }, null, 2)} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Successful Response (200)</h4>
                    <CodeBlock code={JSON.stringify({ id: "1", name: "Alice Smith", email: "alice@example.com", createdAt: "...", updatedAt: "..." }, null, 2)} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="delete" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Delete a User</CardTitle>
                  <CardDescription as="div" className="!mt-2 flex items-center gap-2">
                    <Badge variant="destructive">DELETE</Badge>
                    <code className="font-code text-sm">/api/users/{"{userId}"}</code>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-2">Successful Response (200)</h4>
                  <CodeBlock code={JSON.stringify({ message: "User deleted successfully" }, null, 2)} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </main>
  );
}
