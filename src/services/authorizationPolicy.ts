/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { Policy, type IDatabaseRepository } from '@sbl/authorization'
import { type IPolicy, PolicyModel } from '../models/policy'
import type mongoose from 'mongoose'

export class PolicyRepository implements IDatabaseRepository<Policy> {
  constructor (private readonly databaseClient?: mongoose.Collection) {}
  async find (input: { id: string | number }): Promise<Policy> {
    try {
      const policy: IPolicy | null = await PolicyModel.findById(input.id)
      console.log('policy: ', policy)
      if (!policy) {
        throw new Error(`Policy with id ${input.id} not found`)
      }

      const obj = policy.toObject()
      // Ensure description is null if undefined
      if (obj.description === undefined) {
        obj.description = null
      }
      return Policy.create(obj)
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to find policy: ${error.message}`)
      }
      throw new Error('Unknown error occurred while finding policy')
    }
  }

  async findByQuery (input: { conditions: Record<string, any> }): Promise<Policy[]> {
    try {
      const policies: IPolicy[] = await PolicyModel.find({ name: input.conditions.policiesNames })

      return policies.map(policy => {
        const obj = policy.toObject()
        // Ensure description is null if undefined
        if (obj.description === undefined) {
          obj.description = null
        }
        return Policy.create(obj)
      })
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to find policies by query: ${error.message}`)
      }
      throw new Error('Unknown error occurred while finding policies by query')
    }
  }
}
