import { useState } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, Trash2, Shield, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function AdminTestimonials() {
  const [, setLocation] = useLocation();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  const { data: testimonials, isLoading, error } = trpc.testimonials.listAll.useQuery();
  const utils = trpc.useUtils();
  
  const deleteTestimonial = trpc.testimonials.delete.useMutation({
    onSuccess: () => {
      toast.success("Testimonial deleted successfully");
      utils.testimonials.listAll.invalidate();
      setDeleteId(null);
    },
    onError: (error) => {
      toast.error("Failed to delete testimonial", {
        description: error.message,
      });
      setDeleteId(null);
    },
  });

  // Handle unauthorized access
  if (error?.message === "Unauthorized") {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="container py-16">
          <Card className="max-w-md mx-auto border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Access Denied</CardTitle>
              <CardDescription>
                You don't have permission to access this page.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setLocation("/")} className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Return to Home
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header */}
      <section className="py-8 bg-gradient-to-br from-cyan-50 via-blue-50 to-green-50 border-b">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Manage Testimonials
                </h1>
                <p className="text-muted-foreground">
                  Admin-only page for managing student testimonials
                </p>
              </div>
            </div>
            <Link href="/testimonials">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Testimonials
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container">
          <Card>
            <CardHeader>
              <CardTitle>All Testimonials</CardTitle>
              <CardDescription>
                {testimonials?.length || 0} testimonial{testimonials?.length !== 1 ? 's' : ''} in database
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : testimonials && testimonials.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  No testimonials yet
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Program</TableHead>
                        <TableHead>Tool</TableHead>
                        <TableHead>Phase</TableHead>
                        <TableHead>Testimonial</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {testimonials?.map((testimonial) => (
                        <TableRow key={testimonial.id}>
                          <TableCell className="font-medium">
                            {testimonial.name}
                          </TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {testimonial.program}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{testimonial.tool}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {testimonial.studyType === "foundation" ? "Foundation" : "Training"}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-[300px]">
                            <p className="truncate text-sm text-muted-foreground">
                              "{testimonial.quote}"
                            </p>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(testimonial.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setDeleteId(testimonial.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Testimonial?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the testimonial from the database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteId) {
                  deleteTestimonial.mutate({ id: deleteId });
                }
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              {deleteTestimonial.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
