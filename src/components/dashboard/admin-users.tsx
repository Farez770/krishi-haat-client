"use client";

import { useEffect, useState } from "react";
import { Alert, Avatar, Button, Chip, Spinner, Table } from "@heroui/react";
import {
  FiHome,
  FiMail,
  FiPhone,
  FiRefreshCw,
  FiUser,
  FiUserCheck,
  FiUserX,
  FiUsers,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";

type ManagedUser = {
  _id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  role: string | null;
  district: string | null;
  phone: string | null;
  farmName: string | null;
  isVerified: boolean;
  createdAt: string | null;
};

const columnClass =
  "whitespace-nowrap bg-green-50/80 text-green-900/75";

function getErrorMessage(error: unknown) {
  return error instanceof Error && error.message
    ? error.message
    : "Could not load users.";
}

function getInitials(name?: string | null) {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];

  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatJoinedDate(value?: string | null) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getRoleLabel(role?: string | null) {
  const normalized = role?.trim().toLowerCase();

  if (!normalized || normalized === "user") return "User";
  if (normalized === "operator") return "Operator";
  if (normalized === "admin") return "Admin";

  return role?.trim() || "User";
}

function getRoleChipColor(role?: string | null) {
  const normalized = role?.trim().toLowerCase();

  if (normalized === "admin") return "accent" as const;
  if (normalized === "operator") return "warning" as const;
  return "default" as const;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    setLoading(true);
    setError(null);

    try {
      const data = await apiFetch<ManagedUser[]>("/admin/users");
      setUsers(Array.isArray(data) ? data : []);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialUsers() {
      try {
        const data = await apiFetch<ManagedUser[]>("/admin/users");
        if (!cancelled) setUsers(Array.isArray(data) ? data : []);
      } catch (caughtError) {
        if (!cancelled) setError(getErrorMessage(caughtError));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitialUsers();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="rounded-[24px] bg-[#14532d] p-6 text-white sm:p-8">
        <p className="flex items-center gap-2 text-sm font-medium text-lime-200">
          <FiUsers className="size-4" aria-hidden />
          Admin · User management
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Manage Users
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
          Review registered buyers, operators, and admins. Verified operators
          can create harvest batches for buyers to pre-order.
        </p>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-3 py-10 text-center"
          >
            <Spinner size="lg" color="current" className="text-green-700" aria-hidden />
            <p className="text-sm font-medium text-green-900">Loading users...</p>
          </div>
        </div>
      ) : error ? (
        /* Error state */
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <Alert status="danger" className="rounded-xl">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Could not load users</Alert.Title>
              <Alert.Description>{error}</Alert.Description>
            </Alert.Content>
          </Alert>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={loadUsers}
            className="mt-4 rounded-lg border-green-300 text-green-800"
          >
            <FiRefreshCw aria-hidden />
            Try Again
          </Button>
        </div>
      ) : users.length === 0 ? (
        /* Empty state */
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center rounded-xl border border-dashed border-green-300 bg-green-50/60 px-4 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-2xl bg-green-100 text-green-800">
              <FiUsers className="size-5" aria-hidden />
            </span>
            <h2 className="mt-3 text-base font-semibold text-green-950">
              No users yet
            </h2>
            <p className="mt-1 max-w-md text-sm leading-6 text-gray-500">
              No user accounts were found. Once people register, they will
              appear in this table.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={loadUsers}
              className="mt-4 rounded-lg border-green-300 text-green-800"
            >
              <FiRefreshCw aria-hidden />
              Refresh list
            </Button>
          </div>
        </div>
      ) : (
        /* Users table */
        <div className="overflow-hidden rounded-2xl border border-green-900/10 bg-white shadow-sm [&_.table__cell]:px-2 [&_.table__column]:px-2">
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="Users list" className="min-w-[880px]">
                <Table.Header>
                  <Table.Column isRowHeader className={columnClass}>
                    User
                  </Table.Column>
                  <Table.Column className={columnClass}>Role</Table.Column>
                  <Table.Column className={columnClass}>District</Table.Column>
                  <Table.Column className={columnClass}>Joined</Table.Column>
                  <Table.Column className={columnClass}>
                    Farm &amp; Phone
                  </Table.Column>
                  <Table.Column className={columnClass}>
                    Verification
                  </Table.Column>
                  <Table.Column className={`${columnClass} text-right`}>
                    Actions
                  </Table.Column>
                </Table.Header>

                <Table.Body>
                  {users.map((user) => {
                    const displayName = user.name?.trim() || "Unnamed user";
                    const avatarImage = user.image?.trim() || null;
                    const initials = getInitials(user.name);
                    const role = user.role?.trim().toLowerCase() || "user";
                    const isOperator = role === "operator";
                    const farmName = user.farmName?.trim();
                    const phone = user.phone?.trim();

                    return (
                      <Table.Row key={user._id} id={user._id}>
                        <Table.Cell className="font-normal">
                          <div className="flex items-center gap-2.5">
                            <Avatar
                              size="md"
                              className="size-10 shrink-0 rounded-full bg-green-700"
                            >
                              {avatarImage ? (
                                <Avatar.Image
                                  src={avatarImage}
                                  alt={displayName}
                                  className="object-cover"
                                />
                              ) : null}
                              <Avatar.Fallback className="rounded-full bg-green-700 text-sm font-bold text-white">
                                {initials || <FiUser className="size-4" aria-hidden />}
                              </Avatar.Fallback>
                            </Avatar>

                            <div className="min-w-[8.5rem] max-w-[14rem]">
                              <p className="font-semibold text-green-950">
                                {displayName}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500">
                                <FiMail className="size-3.5 shrink-0" aria-hidden />
                                <span className="break-all">
                                  {user.email?.trim() || "No email provided"}
                                </span>
                              </p>
                            </div>
                          </div>
                        </Table.Cell>

                        <Table.Cell>
                          <Chip
                            color={getRoleChipColor(user.role)}
                            variant="soft"
                            className="font-semibold"
                          >
                            {getRoleLabel(user.role)}
                          </Chip>
                        </Table.Cell>

                        <Table.Cell className="whitespace-nowrap text-gray-700">
                          {user.district?.trim() || (
                            <span className="text-gray-400">Not provided</span>
                          )}
                        </Table.Cell>

                        <Table.Cell className="whitespace-nowrap text-gray-700">
                          {formatJoinedDate(user.createdAt)}
                        </Table.Cell>

                        <Table.Cell className="text-gray-700">
                          {isOperator ? (
                            <div className="min-w-[7rem] space-y-1">
                              <p className="flex items-center gap-1.5 text-sm">
                                <FiHome
                                  className="size-3.5 shrink-0 text-green-700"
                                  aria-hidden
                                />
                                <span>{farmName || "Farm not provided"}</span>
                              </p>
                              <p className="flex items-center gap-1.5 text-xs text-gray-500">
                                <FiPhone className="size-3.5 shrink-0" aria-hidden />
                                <span>{phone || "Phone not provided"}</span>
                              </p>
                            </div>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </Table.Cell>

                        <Table.Cell>
                          {isOperator ? (
                            <Chip
                              color={user.isVerified ? "success" : "warning"}
                              variant="soft"
                              className="font-semibold"
                            >
                              {user.isVerified ? "Verified" : "Unverified"}
                            </Chip>
                          ) : (
                            <span className="whitespace-nowrap text-xs text-gray-400">
                              Not applicable
                            </span>
                          )}
                        </Table.Cell>

                        <Table.Cell>
                          {isOperator ? (
                            <div className="flex justify-end">
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                isDisabled
                                aria-label={`${
                                  user.isVerified ? "Unverify" : "Verify"
                                } ${displayName}`}
                                className={
                                  user.isVerified
                                    ? "rounded-lg border border-amber-200 bg-amber-50 text-amber-700"
                                    : "rounded-lg border border-green-200 bg-green-50 text-green-700"
                                }
                              >
                                {user.isVerified ? (
                                  <FiUserX aria-hidden />
                                ) : (
                                  <FiUserCheck aria-hidden />
                                )}
                                {user.isVerified ? "Unverify" : "Verify"}
                              </Button>
                            </div>
                          ) : (
                            <div className="text-right text-gray-400">—</div>
                          )}
                        </Table.Cell>
                      </Table.Row>
                    );
                  })}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>
      )}
    </div>
  );
}
