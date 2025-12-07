import { useState } from 'react';
import { useAccounts, type CreateAccountInput } from '@/hooks/use-accounts';
import type { Accounts } from '@/generated/models/AccountsModel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Pencil, Trash2, RefreshCw, Building2 } from 'lucide-react';

type DialogMode = 'closed' | 'create' | 'edit' | 'delete';

interface FormData {
  name: string;
  accountnumber: string;
  telephone1: string;
  emailaddress1: string;
  address1_city: string;
}

const emptyForm: FormData = {
  name: '',
  accountnumber: '',
  telephone1: '',
  emailaddress1: '',
  address1_city: '',
};

export function AccountsPage() {
  const { accounts, loading, error, refresh, createAccount, updateAccount, deleteAccount } = useAccounts();

  const [dialogMode, setDialogMode] = useState<DialogMode>('closed');
  const [selectedAccount, setSelectedAccount] = useState<Accounts | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const openCreateDialog = () => {
    setFormData(emptyForm);
    setSelectedAccount(null);
    setDialogMode('create');
  };

  const openEditDialog = (account: Accounts) => {
    setFormData({
      name: account.name,
      accountnumber: account.accountnumber ?? '',
      telephone1: account.telephone1 ?? '',
      emailaddress1: account.emailaddress1 ?? '',
      address1_city: account.address1_city ?? '',
    });
    setSelectedAccount(account);
    setDialogMode('edit');
  };

  const openDeleteDialog = (account: Accounts) => {
    setSelectedAccount(account);
    setDialogMode('delete');
  };

  const closeDialog = () => {
    setDialogMode('closed');
    setSelectedAccount(null);
    setFormData(emptyForm);
  };

  const handleSubmit = async () => {
    setSubmitting(true);

    try {
      if (dialogMode === 'create') {
        const input: CreateAccountInput = {
          name: formData.name,
          accountnumber: formData.accountnumber || undefined,
          telephone1: formData.telephone1 || undefined,
          emailaddress1: formData.emailaddress1 || undefined,
          address1_city: formData.address1_city || undefined,
          statecode: 0,
        };
        await createAccount(input);
      } else if (dialogMode === 'edit' && selectedAccount) {
        await updateAccount(selectedAccount.accountid, {
          name: formData.name,
          accountnumber: formData.accountnumber || undefined,
          telephone1: formData.telephone1 || undefined,
          emailaddress1: formData.emailaddress1 || undefined,
          address1_city: formData.address1_city || undefined,
        });
      }
      closeDialog();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedAccount) return;

    setSubmitting(true);
    try {
      await deleteAccount(selectedAccount.accountid);
      closeDialog();
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (statecode?: number) => {
    const isActive = statecode === 0;
    return (
      <span
        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
          isActive
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
        }`}
      >
        {isActive ? 'Active' : 'Inactive'}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <RefreshCw className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="ml-2 text-muted-foreground">Loading accounts...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive">
        <CardContent className="py-6">
          <p className="text-destructive">{error}</p>
          <Button variant="outline" onClick={refresh} className="mt-4">
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Accounts</h1>
          <p className="text-sm text-muted-foreground">
            Manage your Dataverse accounts ({accounts.length} total)
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={refresh}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button size="sm" onClick={openCreateDialog}>
            <Plus className="mr-2 h-4 w-4" />
            New Account
          </Button>
        </div>
      </div>

      {/* Empty state */}
      {accounts.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 text-lg font-semibold">No accounts yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Create your first account to get started.
            </p>
            <Button onClick={openCreateDialog} className="mt-4">
              <Plus className="mr-2 h-4 w-4" />
              New Account
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Desktop Table View */}
      {accounts.length > 0 && (
        <Card className="hidden sm:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Account #</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((account) => (
                <TableRow key={account.accountid}>
                  <TableCell className="font-medium">{account.name}</TableCell>
                  <TableCell>{account.accountnumber ?? '-'}</TableCell>
                  <TableCell>{account.telephone1 ?? '-'}</TableCell>
                  <TableCell>{account.emailaddress1 ?? '-'}</TableCell>
                  <TableCell>{account.address1_city ?? '-'}</TableCell>
                  <TableCell>{getStatusBadge(account.statecode)}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(account)}
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openDeleteDialog(account)}
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Mobile Card View */}
      {accounts.length > 0 && (
        <div className="space-y-3 sm:hidden">
          {accounts.map((account) => (
            <Card key={account.accountid}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{account.name}</CardTitle>
                  {getStatusBadge(account.statecode)}
                </div>
              </CardHeader>
              <CardContent className="space-y-2 pb-3">
                {account.accountnumber && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Account #: </span>
                    {account.accountnumber}
                  </div>
                )}
                {account.telephone1 && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Phone: </span>
                    <a href={`tel:${account.telephone1}`} className="text-primary">
                      {account.telephone1}
                    </a>
                  </div>
                )}
                {account.emailaddress1 && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Email: </span>
                    <a href={`mailto:${account.emailaddress1}`} className="text-primary">
                      {account.emailaddress1}
                    </a>
                  </div>
                )}
                {account.address1_city && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">City: </span>
                    {account.address1_city}
                  </div>
                )}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => openEditDialog(account)}
                  >
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => openDeleteDialog(account)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogMode === 'create' || dialogMode === 'edit'} onOpenChange={closeDialog}>
        <DialogContent className="w-[calc(100%-2rem)] sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {dialogMode === 'create' ? 'Create Account' : 'Edit Account'}
            </DialogTitle>
            <DialogDescription>
              {dialogMode === 'create'
                ? 'Add a new account to Dataverse.'
                : 'Update the account details.'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name <span className="text-destructive">*</span>
              </label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Account name"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="accountnumber" className="text-sm font-medium">
                Account Number
              </label>
              <Input
                id="accountnumber"
                value={formData.accountnumber}
                onChange={(e) => setFormData({ ...formData, accountnumber: e.target.value })}
                placeholder="ACC-001"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="telephone1" className="text-sm font-medium">
                Phone
              </label>
              <Input
                id="telephone1"
                type="tel"
                value={formData.telephone1}
                onChange={(e) => setFormData({ ...formData, telephone1: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="emailaddress1" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="emailaddress1"
                type="email"
                value={formData.emailaddress1}
                onChange={(e) => setFormData({ ...formData, emailaddress1: e.target.value })}
                placeholder="contact@company.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="address1_city" className="text-sm font-medium">
                City
              </label>
              <Input
                id="address1_city"
                value={formData.address1_city}
                onChange={(e) => setFormData({ ...formData, address1_city: e.target.value })}
                placeholder="Seattle"
              />
            </div>
          </div>

          <DialogFooter className="flex-col gap-2 sm:flex-row">
            <Button variant="outline" onClick={closeDialog} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!formData.name || submitting}
              className="w-full sm:w-auto"
            >
              {submitting ? 'Saving...' : dialogMode === 'create' ? 'Create' : 'Save'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={dialogMode === 'delete'} onOpenChange={closeDialog}>
        <DialogContent className="w-[calc(100%-2rem)] sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Account</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedAccount?.name}"? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="flex-col gap-2 sm:flex-row">
            <Button variant="outline" onClick={closeDialog} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={submitting}
              className="w-full sm:w-auto"
            >
              {submitting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
