import { useQuery } from "@tanstack/react-query";
import api from "@/Utils/api";
import { createCrudHooks } from "./useCrud";

const { useList, useCreate, useUpdate, useDelete } = createCrudHooks("mahasiswa");

export const useMahasiswa = useList;
export const useCreateMahasiswa = useCreate;
export const useUpdateMahasiswa = useUpdate;
export const useDeleteMahasiswa = useDelete;

export const useMahasiswaDetail = (nim) =>
  useQuery({
    queryKey: ["mahasiswa"],
    queryFn: async () => (await api.get("/mahasiswa")).data,
    select: (list) =>
      list.find((m) => String(m.nim) === String(nim)) ?? null,
    enabled: !!nim,
  });