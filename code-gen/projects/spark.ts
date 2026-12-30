import identity from "lodash.identity";
import pickBy from "lodash.pickby";
import fs from "fs";
import { fillApiPath } from "@node-sdk/utils";
import { Logger } from "@node-sdk/typings";
import { formatErrors } from "@node-sdk/client/utils";
import { IRequestOptions } from "@node-sdk/code-gen/types";
import { IPayload } from "@node-sdk/client/types";
import { HttpInstance } from "@node-sdk/typings/http";
import { Readable } from "stream";
import { stringify } from "qs";
import slides from "./slides";

// auto gen
export default abstract class Client extends slides {
    declare tokenManager;

    declare domain;

    declare logger: Logger;

    declare httpInstance: HttpInstance;

    abstract formatPayload(
        // eslint-disable-next-line no-unused-vars
        payload?: IPayload,
        // eslint-disable-next-line no-unused-vars
        options?: IRequestOptions
    ): Promise<Required<IPayload>>;

    /**
         
         */
    spark = {
        v1: {
            /**
             * app.table
             */
            appTable: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.table&apiName=delete_table_records&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=delete_table_records&project=spark&resource=app.table&version=v1 document }
                 *
                 * 删除数据表中的记录
                 *
                 * 删除指定应用下数据表中符合filter筛选条件的记录，删除后记录不可恢复。
                 */
                deleteTableRecords: async (
                    payload?: {
                        params: { filter: string; env?: string };
                        path: { app_id: string; table_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/tables/:table_name/records`,
                                path
                            ),
                            method: "DELETE",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.table&apiName=post_table_records&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=post_table_records&project=spark&resource=app.table&version=v1 document }
                 *
                 * 向数据表中添加或更新记录
                 *
                 * 向应用下的数据表中添加或更新记录。
                 */
                postTableRecords: async (
                    payload?: {
                        data: { records: string };
                        params?: {
                            columns?: string;
                            on_conflict?: string;
                            env?: string;
                            user_identifier_type?: string;
                        };
                        path: { app_id: string; table_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { record_ids: Array<string> };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/tables/:table_name/records`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.table&apiName=patch_table_records&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch_table_records&project=spark&resource=app.table&version=v1 document }
                 *
                 * 按条件更新数据表中的记录
                 *
                 * 将数据表中符合filter条件的记录更新为record参数指定的内容。
                 */
                patchTableRecords: async (
                    payload?: {
                        data: { record: string };
                        params: {
                            filter: string;
                            env?: string;
                            user_identifier_type?: string;
                        };
                        path: { app_id: string; table_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { record_ids: Array<string> };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/tables/:table_name/records`,
                                path
                            ),
                            method: "PATCH",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.table&apiName=batch_update_table_records&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=batch_update_table_records&project=spark&resource=app.table&version=v1 document }
                 *
                 * 批量更新数据表中的记录
                 *
                 * 批量更新应用下的数据表中的记录，每条记录需包含主键如_id，单次最多500条。
                 */
                batchUpdateTableRecords: async (
                    payload?: {
                        data: { records: string };
                        params?: {
                            env?: string;
                            user_identifier_type?: string;
                        };
                        path: { app_id: string; table_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { record_ids: Array<string> };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/tables/:table_name/records_batch_update`,
                                path
                            ),
                            method: "PATCH",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.table&apiName=get_table_detail&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_table_detail&project=spark&resource=app.table&version=v1 document }
                 *
                 * 获取数据表详细信息
                 *
                 * 获取应用下的数据表详情，包含数据表名称、描述，以及数据表列信息等字段。
                 */
                getTableDetail: async (
                    payload?: {
                        params?: { env?: string; format?: string };
                        path: { app_id: string; table_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    name: string;
                                    description: string;
                                    columns: Array<{
                                        name: string;
                                        description: string;
                                        data_type: string;
                                        is_primary_key: boolean;
                                        is_unique: boolean;
                                        is_auto_increment: boolean;
                                        is_array: boolean;
                                        is_allow_null: boolean;
                                        default_value: string;
                                    }>;
                                    indexes?: Array<{
                                        name: string;
                                        columns?: Array<string>;
                                        type: string;
                                        definition: string;
                                    }>;
                                    constraints?: Array<{
                                        type: string;
                                        name: string;
                                        columns: Array<string>;
                                        referenced_table?: string;
                                        referenced_columns?: Array<string>;
                                    }>;
                                    estimated_row_count?: number;
                                    size_bytes?: number;
                                    ddl?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/tables/:table_name`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.table&apiName=get_table_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_table_list&project=spark&resource=app.table&version=v1 document }
                 *
                 * 获取数据表列表
                 *
                 * 获取应用下的数据表列表，包含数据表名称、描述，以及数据表列信息等字段。
                 */
                getTableList: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            env?: string;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    has_more: boolean;
                                    page_token: string;
                                    items: Array<{
                                        name: string;
                                        description: string;
                                        columns: Array<{
                                            name: string;
                                            description: string;
                                            data_type: string;
                                            is_primary_key: boolean;
                                            is_unique: boolean;
                                            is_auto_increment: boolean;
                                            is_array: boolean;
                                            is_allow_null: boolean;
                                            default_value: string;
                                        }>;
                                        indexes?: Array<{
                                            name: string;
                                            columns?: Array<string>;
                                            type: string;
                                            definition: string;
                                        }>;
                                        constraints?: Array<{
                                            type: string;
                                            name: string;
                                            columns: Array<string>;
                                            referenced_table?: string;
                                            referenced_columns?: Array<string>;
                                        }>;
                                        estimated_row_count?: number;
                                        size_bytes?: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/tables`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.table&apiName=get_table_record_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_table_record_list&project=spark&resource=app.table&version=v1 document }
                 *
                 * 查询数据表数据记录
                 *
                 * 查询应用下的数据表数据记录，包括指定列、字段值及分页信息，适用于需要获取应用下某数据表数据的记录、展示等场景。
                 */
                getTableRecordList: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            select?: string;
                            filter?: string;
                            order?: string;
                            env?: string;
                            user_identifier_type?: string;
                        };
                        path: { app_id: string; table_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    has_more: boolean;
                                    page_token: string;
                                    total: number;
                                    items: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/tables/:table_name/records`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * app.enum
             */
            appEnum: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.enum&apiName=get_enum_detail&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_enum_detail&project=spark&resource=app.enum&version=v1 document }
                 *
                 * 获取自定义枚举详细信息
                 *
                 * 获取应用下的自定义枚举详细信息，包括枚举名称、描述、枚举值列表等字段信息。
                 */
                getEnumDetail: async (
                    payload?: {
                        params?: { env?: string };
                        path: { app_id: string; enum_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    name: string;
                                    description: string;
                                    options: Array<string>;
                                    created_at: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/enums/:enum_name`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.enum&apiName=get_enum_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_enum_list&project=spark&resource=app.enum&version=v1 document }
                 *
                 * 获取自定义枚举列表
                 *
                 * 获取应用下的自定义枚举列表，包括枚举名称、描述、枚举值列表等字段信息。
                 */
                getEnumList: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            env?: string;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    has_more: boolean;
                                    page_token: string;
                                    items: Array<{
                                        name: string;
                                        description: string;
                                        options: Array<string>;
                                        created_at: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/enums`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * app.view
             */
            appView: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.view&apiName=get_view_record_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_view_record_list&project=spark&resource=app.view&version=v1 document }
                 *
                 * 查询视图数据记录
                 *
                 * 查询应用下的视图数据记录，包括指定列、字段值及分页信息，适用于需要获取应用下某视图数据的记录、展示等场景。
                 */
                getViewRecordList: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            select?: string;
                            filter?: string;
                            order?: string;
                            env?: string;
                            user_identifier_type?: string;
                        };
                        path: { app_id: string; view_name: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    has_more: boolean;
                                    page_token: string;
                                    total: number;
                                    items: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/views/:view_name/records`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * app.storage
             */
            appStorage: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.storage&apiName=upload&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload&project=spark&resource=app.storage&version=v1 document }
                 *
                 * 上传文件
                 *
                 * 用于上传 20MB（含） 以内的文件
                 */
                upload: async (
                    payload?: {
                        data: {
                            file_name: string;
                            check_sum?: string;
                            file: Buffer | fs.ReadStream;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    file_key: string;
                                    file_url: string;
                                    file_name: string;
                                    file_size: number;
                                    mime_type: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/storage/upload`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers: {
                                ...headers,
                                "Content-Type": "multipart/form-data",
                            },
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                    return res?.data || null;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.storage&apiName=download&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=download&project=spark&resource=app.storage&version=v1 document }
                 *
                 * 下载文件
                 *
                 * 用于下传 20MB（含） 以内的文件
                 */
                download: async (
                    payload?: {
                        params?: { file_key?: string; file_url?: string };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { content_type: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/storage`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers: {
                                ...headers,
                                "Content-Type": "multipart/form-data",
                            },
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                    return res?.data || null;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.storage&apiName=upload_initialize&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload_initialize&project=spark&resource=app.storage&version=v1 document }
                 *
                 * 分片上传文件 - 创建上传请求
                 *
                 * 发送初始化请求，以获取上传请求 ID和分片策略，为上传分片做准备。获取结果后可调用`上传分片`接口完成文件分片上传。
                 */
                uploadInitialize: async (
                    payload?: {
                        data: {
                            file_name: string;
                            file_size: number;
                            mime_type?: string;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    upload_id: string;
                                    chunk_size: number;
                                    chunk_numbers: number;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/storage/upload/initialize`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.storage&apiName=upload_part&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload_part&project=spark&resource=app.storage&version=v1 document }
                 *
                 * 分片上传文件 - 上传分片
                 *
                 * 根据`创建上传请求`接口返回的上传请求 ID 和分片策略上传对应的文件分片。全部上传完成后可调用`完成上传`接口完成文件分片上传。
                 */
                uploadPart: async (
                    payload?: {
                        data: {
                            upload_id: string;
                            chunk_index: number;
                            file: Buffer | fs.ReadStream;
                            chunk_check_sum?: string;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<
                            any,
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/storage/upload/part`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers: {
                                ...headers,
                                "Content-Type": "multipart/form-data",
                            },
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                    return res?.data || null;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.storage&apiName=upload_complete&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload_complete&project=spark&resource=app.storage&version=v1 document }
                 *
                 * 分片上传文件 - 完成上传
                 *
                 * 调用`上传分片`将分片全部上传完毕后，调用本接口触发完成上传。
                 */
                uploadComplete: async (
                    payload?: {
                        data: { upload_id: string };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    file_key: string;
                                    file_url: string;
                                    file_name: string;
                                    file_size: number;
                                    mime_type: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/storage/upload/complete`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * app
             */
            app: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=icon&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=icon&project=spark&resource=app&version=v1 document }
                 *
                 * 上传妙搭应用图标
                 *
                 * 上传妙搭应用图标
                 */
                icon: async (
                    payload?: {
                        data: { file: Buffer | fs.ReadStream };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { icon_url?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/icon`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers: {
                                ...headers,
                                "Content-Type": "multipart/form-data",
                            },
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                    return res?.data || null;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=upload_html_code_and_release&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload_html_code_and_release&project=spark&resource=app&version=v1 document }
                 *
                 * 上传 HTML 代码并发布;
                 *
                 * 上传 HTML 代码并发布;
                 */
                uploadHtmlCodeAndRelease: async (
                    payload?: {
                        data: { file: Buffer | fs.ReadStream };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { url?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/upload_and_release_html_code`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers: {
                                ...headers,
                                "Content-Type": "multipart/form-data",
                            },
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                    return res?.data || null;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=get_app_visibility&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_app_visibility&project=spark&resource=app&version=v1 document }
                 *
                 * 获取妙搭应用可用范围;
                 *
                 * 获取妙搭应用可用范围;
                 */
                getAppVisibility: async (
                    payload?: {
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    scope?: string;
                                    users?: Array<string>;
                                    departments?: Array<string>;
                                    chats?: Array<string>;
                                    apply_config?: {
                                        enabled?: boolean;
                                        approvers?: Array<string>;
                                    };
                                    require_login?: boolean;
                                    share_scope_type?: number;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/access-scope`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=update_app_visibility&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=update_app_visibility&project=spark&resource=app&version=v1 document }
                 *
                 * 更新妙搭应用可用范围
                 *
                 * 更新妙搭应用可用范围
                 */
                updateAppVisibility: async (
                    payload?: {
                        data?: {
                            users?: Array<string>;
                            departments?: Array<string>;
                            chats?: Array<string>;
                            apply_config?: {
                                enabled?: boolean;
                                approvers?: Array<string>;
                            };
                            require_login?: boolean;
                            scope?: string;
                            share_scope_type?: number;
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/access-scope`,
                                path
                            ),
                            method: "PUT",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=sql_commands&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=sql_commands&project=spark&resource=app&version=v1 document }
                 *
                 * 执行 SQL
                 *
                 * 在应用下执行 SQL。
                 */
                sqlCommands: async (
                    payload?: {
                        data: { sql: string };
                        params?: { env?: string; transactional?: boolean };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { result: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/sql_commands`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=patch&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=spark&resource=app&version=v1 document }
                 *
                 * 更新妙搭应用信息
                 *
                 * 更新妙搭应用信息
                 */
                patch: async (
                    payload?: {
                        data?: {
                            name?: string;
                            description?: string;
                            icon_url?: string;
                            badge_status?: string;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    app?: {
                                        app_id?: string;
                                        app_type?: string;
                                        name?: string;
                                        description?: string;
                                        icon_url?: string;
                                        created_at?: string;
                                        updated_at?: string;
                                        is_published?: boolean;
                                        online_url?: string;
                                        meta_token?: string;
                                        status?: string;
                                        owner_id?: string;
                                        creator_id?: string;
                                        admin_ids?: Array<string>;
                                        developer_ids?: Array<string>;
                                        meta_doc_type?: string;
                                        badge_status?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id`,
                                path
                            ),
                            method: "PATCH",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=spark&resource=app&version=v1 document }
                 *
                 * 批量获取妙搭应用
                 *
                 * 批量获取妙搭应用
                 */
                list: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            app_type?: string;
                            keyword?: string;
                            scope?: string;
                            ownership?: string;
                            owner_id?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    page_token?: string;
                                    items?: Array<{
                                        app_id?: string;
                                        app_type?: string;
                                        name?: string;
                                        description?: string;
                                        icon_url?: string;
                                        created_at?: string;
                                        updated_at?: string;
                                        is_published?: boolean;
                                        online_url?: string;
                                        meta_token?: string;
                                        status?: string;
                                        owner_id?: string;
                                        creator_id?: string;
                                        admin_ids?: Array<string>;
                                        developer_ids?: Array<string>;
                                        meta_doc_type?: string;
                                        badge_status?: string;
                                    }>;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=create&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=spark&resource=app&version=v1 document }
                 *
                 * 创建妙搭应用
                 *
                 * 创建妙搭应用
                 */
                create: async (
                    payload?: {
                        data: {
                            name: string;
                            app_type: string;
                            description?: string;
                            icon_url?: string;
                            source_agent?: string;
                            idempotent_key?: string;
                            access_scope?: string;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    app?: {
                                        app_id?: string;
                                        app_type?: string;
                                        name?: string;
                                        description?: string;
                                        icon_url?: string;
                                        created_at?: string;
                                        updated_at?: string;
                                        is_published?: boolean;
                                        online_url?: string;
                                        meta_token?: string;
                                        status?: string;
                                        owner_id?: string;
                                        creator_id?: string;
                                        admin_ids?: Array<string>;
                                        developer_ids?: Array<string>;
                                        meta_doc_type?: string;
                                        badge_status?: string;
                                    };
                                    access_scope_result?: {
                                        applied: boolean;
                                        reason_code?: string;
                                        message?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=export&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=export&project=spark&resource=app&version=v1 document }
                 *
                 * 导出妙搭应用代码包
                 *
                 * 导出妙搭应用的代码快照，以 zip 压缩包的二进制流形式直接返回，调用方可直接落盘为 `.zip` 文件。;;按应用类型，导出内容有所不同：;;| 应用类型 | 导出内容 |;| --- | --- |;| 全栈应用、前端应用等（代码托管在妙搭代码仓库） | 代码仓库中某次提交的快照。定位优先级：`release_id` > `checkpoint_id` > 默认分支最新提交。**不包含**沙箱中尚未保存为检查点的改动 |;| 静态 HTML 应用、豆包网页应用（仅托管构建产物） | 最近一次发布成功版本的构建产物（非原始源码），忽略 `checkpoint_id` 与 `release_id`。应用从未发布成功时无法导出 |
                 *
                 * - 本接口成功时返回 zip 二进制流，**不是** JSON 结构；失败时返回对应的 HTTP 状态码与纯文本错误信息，详见下方「响应」与「错误码」。;- 导出的压缩包大小上限为 50 MB，超出时返回 HTTP 413。;;- `app_id` 与 `meta_token` 必须且只能传一个；`checkpoint_id` 与 `release_id` 最多传一个。;- 使用 `user_access_token` 调用时，当前用户需为应用协作者且拥有下载权限（可在妙搭应用详情页设置）；使用 `tenant_access_token` 调用时，仅校验应用归属于当前租户。
                 */
                export: async (
                    payload?: {
                        data?: {
                            app_id?: string;
                            meta_token?: string;
                            checkpoint_id?: string;
                            release_id?: string;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/export`,
                                path
                            ),
                            method: "POST",
                            headers,
                            data,
                            params,
                            responseType: "stream",
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                            $return_headers: true,
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });

                    const checkIsReadable = () => {
                        const consumedError =
                            "The stream has already been consumed";
                        if (!res.data.readable) {
                            this.logger.error(consumedError);
                            throw new Error(consumedError);
                        }
                    };

                    return {
                        writeFile: async (filePath: string) => {
                            checkIsReadable();
                            return new Promise((resolve, reject) => {
                                const writableStream =
                                    fs.createWriteStream(filePath);
                                writableStream.on("finish", () => {
                                    resolve(filePath);
                                });
                                writableStream.on("error", (e) => {
                                    reject(e);
                                });
                                res.data.pipe(writableStream);
                            });
                        },
                        getReadableStream: () => {
                            checkIsReadable();
                            return res.data as Readable;
                        },
                        headers: res.headers,
                    };
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=query_analytics_data&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=query_analytics_data&project=spark&resource=app&version=v1 document }
                 *
                 * 获取妙搭应用运营数据趋势;
                 *
                 * 获取妙搭应用运营数据趋势;
                 */
                queryAnalyticsData: async (
                    payload?: {
                        data: {
                            metric_types: Array<
                                | "TOTAL_USER"
                                | "ACTIVE_USER"
                                | "NEW_USER"
                                | "PAGE_VIEW"
                                | "API_REQUEST"
                            >;
                            start_timestamp_ns: string;
                            end_timestamp_ns: string;
                            time_aggregation_unit: "DAY" | "WEEK" | "MONTH";
                            filter?: {
                                page?: string;
                                device_types?: Array<string>;
                            };
                            need_pack_lack_point?: boolean;
                            group_by?: string;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    series?: Array<{
                                        metric_type:
                                            | "TOTAL_USER"
                                            | "ACTIVE_USER"
                                            | "NEW_USER"
                                            | "PAGE_VIEW"
                                            | "API_REQUEST";
                                        points?: Array<{
                                            timestamp_ns: string;
                                            value: number;
                                            dimensions: Array<{
                                                key: string;
                                                value: string;
                                            }>;
                                        }>;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/query_analytics_data`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=search_logs&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search_logs&project=spark&resource=app&version=v1 document }
                 *
                 * 查询应用日志
                 *
                 * 查询指定应用的日志，支持按环境、时间范围、日志级别和关键词筛选。
                 */
                searchLogs: async (
                    payload?: {
                        data: {
                            app_env: string;
                            start_timestamp_ns?: string;
                            end_timestamp_ns?: string;
                            limit: string;
                            page_token?: string;
                            filter?: {
                                levels?: Array<string>;
                                log_ids?: Array<string>;
                                trace_ids?: Array<string>;
                                modules?: Array<string>;
                                user_ids?: Array<string>;
                                pages?: Array<string>;
                                apis?: Array<string>;
                                min_duration_ms?: string;
                                max_duration_ms?: string;
                                keyword?: string;
                            };
                            fetch_fields?: Array<string>;
                        };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    log_items?: Array<{
                                        id: string;
                                        body: string;
                                        severity_text: string;
                                        timestamp_ns: string;
                                        attributes?: Array<{
                                            key: string;
                                            value: string;
                                        }>;
                                        span_id?: string;
                                        trace_id?: string;
                                    }>;
                                    next_page_token: string;
                                    has_more: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/search_logs`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=open_api_analytics_overview&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=open_api_analytics_overview&project=spark&resource=app&version=v1 document }
                 *
                 * 获取妙搭应用运营数据总览
                 *
                 * 获取妙搭应用运营数据总览
                 */
                openApiAnalyticsOverview: async (
                    payload?: {
                        params: { start_time: string; end_time: string };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    active_users?: {
                                        value: string;
                                        prev_value: string;
                                        diff: string;
                                        ratio: number;
                                    };
                                    signups?: {
                                        value: string;
                                        prev_value: string;
                                        diff: string;
                                        ratio: number;
                                    };
                                    page_views?: {
                                        value: string;
                                        prev_value: string;
                                        diff: string;
                                        ratio: number;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/analytics/overview`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app&apiName=open_api_credit_usage&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=open_api_credit_usage&project=spark&resource=app&version=v1 document }
                 *
                 * 获取妙搭应用消耗 AI 额度
                 *
                 * 获取妙搭应用消耗 AI 额度
                 */
                openApiCreditUsage: async (
                    payload?: {
                        params: { start_time: string; end_time: string };
                        path: { app_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    total?: number;
                                    points?: Array<{
                                        timestamp: string;
                                        credit_usage: number;
                                        credit_usage_enterprise: number;
                                        credit_usage_personal: number;
                                    }>;
                                    total_enterprise?: number;
                                    total_personal?: number;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/credit_usage`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * directory.user
             */
            directoryUser: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=directory.user&apiName=id_convert&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=id_convert&project=spark&resource=directory.user&version=v1 document }
                 *
                 * 转换飞书妙搭和飞书开放平台用户 ID
                 *
                 * 转换飞书妙搭和飞书开放平台之间的用户 ID;#### 使用场景;适用于需要在飞书妙搭和飞书开放平台之间转换用户身份的场景;#### 实现方式;通过指定转换类型（id_convert_type）和待转换的 ID 列表（ids）实现指定 ID 转换
                 */
                idConvert: async (
                    payload?: {
                        data: { id_convert_type: number; ids?: Array<string> };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    items?: Array<{
                                        source_id: string;
                                        target_id: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/directory/user/id_convert`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * app.release
             */
            appRelease: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.release&apiName=update&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=update&project=spark&resource=app.release&version=v1 document }
                 *
                 * 回写发布节点状态
                 *
                 * 外部审核系统收到妙搭发布流水线的 webhook 通知后，调用本接口对处于等待态（`PENDING`）的发布节点做出裁决（通过 / 拒绝 / 撤回），或仅回填审核单链接、操作人与审批意见，供开发者在妙搭发布详情页查看审核进度。;;一次调用只操作一个节点，节点允许的状态流转如下：;;| 当前状态 | 动作 | 流转后状态 | 说明 |;| --- | --- | --- | --- |;| PENDING | approve | APPROVED | 审核通过，流水线继续执行 |;| PENDING | reject | REJECTED | 审核拒绝，本次发布终止 |;| PENDING | cancel | CANCELED | 外部撤回，本次发布终止（等价于开发者在妙搭内手动撤回） |;| PENDING | 不传 | PENDING | 不改变节点状态，仅回写 result（例如先回填审核单链接） |
                 *
                 * - 仅 `PENDING` 状态的节点可以被裁决；节点进入终态（APPROVED / REJECTED / CANCELED）后不可改为其他结论，提交相反结论会返回参数错误。;- 节点进入终态后，再次回写的 `approval_url` 不会生效，响应中返回的是已保存的值。;- `action` 与 `result.approval_url` 至少传一个；仅传 `operator` 或 `message` 视为空请求。;;- 路径参数 `release_id` 与请求体参数 `node_task_id` 均取自妙搭发出的 webhook 请求，分别对应 payload 中的 `data.release_id` 与 `data.node_task_id`（`node_task_id` 同时也是请求头 `X-Aily-Event-Id` 的值，可作为幂等键）。;- 接口幂等：对已裁决的节点重复提交相同结论，返回该节点当前状态，不会报错。;- 以应用身份调用时妙搭无法识别具体审批人，建议通过 `result.operator` 传入审批人标识，便于留痕追溯。
                 */
                update: async (
                    payload?: {
                        data: {
                            node_task_id: string;
                            action?: string;
                            result?: {
                                approval_url?: string;
                                operator?: string;
                                message?: string;
                            };
                        };
                        path: { app_id: string; release_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    app_id: string;
                                    release_id: string;
                                    node_task_id: string;
                                    node: string;
                                    node_status: string;
                                    result?: {
                                        approval_url?: string;
                                        operator?: string;
                                        message?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/apps/:app_id/releases/:release_id`,
                                path
                            ),
                            method: "PUT",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * app.available_scope
             */
            appAvailableScope: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.available_scope&apiName=open_api_get_miaoda_available_scope&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=open_api_get_miaoda_available_scope&project=spark&resource=app.available_scope&version=v1 document }
                 *
                 * 获取妙搭产品使用权限
                 *
                 * 获取妙搭产品当前生效的使用权限配置 (可用范围模式 + 允许 / 禁用名单)
                 */
                openApiGetMiaodaAvailableScope: async (
                    payload?: {},
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    available_scope?:
                                        | "ALLOW_ALL"
                                        | "DENY_ALL"
                                        | "ALLOW_PART"
                                        | "DENY_PART";
                                    department_ids?: Array<string>;
                                    user_ids?: Array<string>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/available_scope`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=spark&resource=app.available_scope&apiName=open_api_update_miaoda_available_scope&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=open_api_update_miaoda_available_scope&project=spark&resource=app.available_scope&version=v1 document }
                 *
                 * 修改妙搭产品使用权限
                 *
                 * 修改妙搭产品的使用权限，即配置哪些部门 / 成员被允许 (或禁止) 使用妙搭产品
                 */
                openApiUpdateMiaodaAvailableScope: async (
                    payload?: {
                        data: {
                            available_scope:
                                | "ALLOW_ALL"
                                | "DENY_ALL"
                                | "ALLOW_PART"
                                | "DENY_PART";
                            department_ids?: Array<string>;
                            user_ids?: Array<string>;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/spark/v1/available_scope`,
                                path
                            ),
                            method: "PUT",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
        },
    };
}
