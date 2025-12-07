import { useState, useEffect, useCallback } from 'react';
import { AccountsService } from '@/generated/services/AccountsService';
import type { Accounts } from '@/generated/models/AccountsModel';
import type { IGetAllOptions } from '@/generated/models/CommonModels';

export type CreateAccountInput = Omit<Accounts, 'accountid' | 'ownerid' | 'owneridname' | 'owneridtype' | 'owneridyominame' | 'statecode'> & {
  statecode?: number;
};
export type UpdateAccountInput = Partial<Omit<Accounts, 'accountid'>>;

interface UseAccountsState {
  accounts: Accounts[];
  loading: boolean;
  error: string | null;
}

interface UseAccountsReturn extends UseAccountsState {
  /** Refresh the accounts list */
  refresh: () => Promise<void>;
  /** Create a new account */
  createAccount: (input: CreateAccountInput) => Promise<Accounts | null>;
  /** Update an existing account */
  updateAccount: (id: string, input: UpdateAccountInput) => Promise<boolean>;
  /** Delete an account */
  deleteAccount: (id: string) => Promise<boolean>;
  /** Get a single account by ID */
  getAccount: (id: string) => Promise<Accounts | null>;
}

interface UseAccountsOptions {
  /** Auto-fetch on mount */
  autoFetch?: boolean;
  /** Query options for getAll */
  queryOptions?: IGetAllOptions;
}

/**
 * Hook for managing Accounts data from Dataverse
 *
 * @example
 * ```tsx
 * const { accounts, loading, error, createAccount, updateAccount, deleteAccount } = useAccounts();
 *
 * // Create
 * const newAccount = await createAccount({ name: 'New Corp', telephone1: '555-1234' });
 *
 * // Update
 * await updateAccount(accountId, { name: 'Updated Name' });
 *
 * // Delete
 * await deleteAccount(accountId);
 * ```
 */
export function useAccounts(options: UseAccountsOptions = {}): UseAccountsReturn {
  const { autoFetch = true, queryOptions } = options;

  const [state, setState] = useState<UseAccountsState>({
    accounts: [],
    loading: autoFetch,
    error: null,
  });

  const fetchAccounts = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const result = await AccountsService.getAll(queryOptions);

      if (result.error) {
        const errorMsg = typeof result.error === 'string' ? result.error : result.error?.message ?? 'Unknown error';
        setState(prev => ({ ...prev, loading: false, error: errorMsg }));
        return;
      }

      setState({
        accounts: result.data ?? [],
        loading: false,
        error: null,
      });
    } catch (err) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to fetch accounts',
      }));
    }
  }, [queryOptions]);

  useEffect(() => {
    if (autoFetch) {
      fetchAccounts();
    }
  }, [autoFetch, fetchAccounts]);

  const createAccount = useCallback(async (input: CreateAccountInput): Promise<Accounts | null> => {
    try {
      // Cast needed because SDK types require all fields, but Dataverse auto-populates owner fields
      const result = await AccountsService.create(input as Omit<Accounts, 'accountid'>);

      if (result.error) {
        const errorMsg = typeof result.error === 'string' ? result.error : result.error?.message ?? 'Failed to create account';
        setState(prev => ({ ...prev, error: errorMsg }));
        return null;
      }

      if (result.data) {
        setState(prev => ({
          ...prev,
          accounts: [...prev.accounts, result.data!],
          error: null,
        }));
        return result.data;
      }

      return null;
    } catch (err) {
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Failed to create account',
      }));
      return null;
    }
  }, []);

  const updateAccount = useCallback(async (id: string, input: UpdateAccountInput): Promise<boolean> => {
    try {
      const result = await AccountsService.update(id, input);

      if (result.error) {
        const errorMsg = typeof result.error === 'string' ? result.error : result.error?.message ?? 'Failed to update account';
        setState(prev => ({ ...prev, error: errorMsg }));
        return false;
      }

      setState(prev => ({
        ...prev,
        accounts: prev.accounts.map(account =>
          account.accountid === id ? { ...account, ...input } : account
        ),
        error: null,
      }));

      return true;
    } catch (err) {
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Failed to update account',
      }));
      return false;
    }
  }, []);

  const deleteAccount = useCallback(async (id: string): Promise<boolean> => {
    try {
      await AccountsService.delete(id);

      setState(prev => ({
        ...prev,
        accounts: prev.accounts.filter(account => account.accountid !== id),
        error: null,
      }));

      return true;
    } catch (err) {
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Failed to delete account',
      }));
      return false;
    }
  }, []);

  const getAccount = useCallback(async (id: string): Promise<Accounts | null> => {
    try {
      const result = await AccountsService.get(id);

      if (result.error) {
        const errorMsg = typeof result.error === 'string' ? result.error : result.error?.message ?? 'Failed to fetch account';
        setState(prev => ({ ...prev, error: errorMsg }));
        return null;
      }

      return result.data ?? null;
    } catch (err) {
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Failed to fetch account',
      }));
      return null;
    }
  }, []);

  return {
    ...state,
    refresh: fetchAccounts,
    createAccount,
    updateAccount,
    deleteAccount,
    getAccount,
  };
}
