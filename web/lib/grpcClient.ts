import path from 'path'
import { existsSync } from 'fs'
import * as grpc from '@grpc/grpc-js'
import * as protoLoader from '@grpc/proto-loader'
import { promisify } from 'util'
import type { City } from './generated/city'

const isDocker = existsSync(path.join(process.cwd(), 'proto', 'city.proto'))

const PROTO_PATH = isDocker
  ? path.join(process.cwd(), 'proto', 'city.proto')
  : path.join(process.cwd(), '..', 'proto', 'city.proto')

const GRPC_ADDR = isDocker ? 'go-city-service:50051' : 'localhost:50051'

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
})

const proto = grpc.loadPackageDefinition(packageDefinition) as any

const client = new proto.city.CityService(GRPC_ADDR, grpc.credentials.createInsecure())

export async function listCities(): Promise<City[]> {
  const fn = promisify(client.ListCities.bind(client))
  const res = (await fn({})) as { cities: City[] }
  return res.cities
}

export async function getCity(id: string): Promise<City> {
  const fn = promisify(client.GetCity.bind(client))
  const res = (await fn({ id })) as { city: City }
  return res.city
}
