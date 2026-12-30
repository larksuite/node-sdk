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
import vault from "./vault";

// auto gen
export default abstract class Client extends vault {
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
    vc = {
        /**
         * material
         */
        material: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=material&apiName=upload_meta&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload_meta&project=vc&resource=material&version=v1 document }
             */
            uploadMeta: async (
                payload?: {
                    data: {
                        materials: Array<{
                            name?: string;
                            file_token: string;
                            file_size: number;
                            device_type: number;
                            material_type: number;
                            material_source: number;
                        }>;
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
                                results?: Array<{
                                    file_token?: string;
                                    result?: number;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/materials/upload_meta`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=material&apiName=remove&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=remove&project=vc&resource=material&version=v1 document }
             */
            remove: async (
                payload?: {
                    data: { file_tokens: Array<string> };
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
                                results?: Array<{
                                    file_token?: string;
                                    result?: number;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/materials/remove`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=material&apiName=pull_meta&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=pull_meta&project=vc&resource=material&version=v1 document }
             */
            pullMeta: async (
                payload?: {
                    params?: { device_type?: number; material_type?: number };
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
                                materials: Array<{
                                    name?: string;
                                    file_token: string;
                                    file_size: number;
                                    device_type: number;
                                    material_type: number;
                                    review_result?: number;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/materials/pull_meta`,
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
         * meeting.recording
         */
        meetingRecording: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=start&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=start&project=vc&resource=meeting.recording&version=v1 document }
             *
             * 开始录制
             *
             * 在会议中开始录制。
             *
             * 会议正在进行中，且操作者具有相应权限（如果操作者为用户，必须是会中当前主持人）
             */
            start: async (
                payload?: {
                    data?: { timezone?: number };
                    path?: { meeting_id?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording/start`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=stop&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=stop&project=vc&resource=meeting.recording&version=v1 document }
             *
             * 停止录制
             *
             * 在会议中停止录制。
             *
             * 会议正在录制中，且操作者具有相应权限（如果操作者为用户，必须是会中当前主持人）
             */
            stop: async (
                payload?: {
                    path?: { meeting_id?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording/stop`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=set_permission&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_permission&project=vc&resource=meeting.recording&version=v1 document }
             *
             * 授权录制文件
             *
             * 将一个会议的录制文件授权给组织、用户或公开到公网。
             *
             * 会议结束后并且收到了"录制完成"的事件方可进行授权；会议owner（通过开放平台预约的会议即为预约人）才有权限操作
             */
            setPermission: async (
                payload?: {
                    data: {
                        permission_objects: Array<{
                            id?: string;
                            type: number;
                            permission: number;
                        }>;
                        action_type?: number;
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { meeting_id?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording/set_permission`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting.recording&version=v1 document }
             *
             * 获取录制文件
             *
             * 获取一个会议的录制文件。
             */
            get: async (
                payload?: {
                    path?: { meeting_id?: string };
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
                                recording?: {
                                    id?: string;
                                    meeting_id?: string;
                                    url?: string;
                                    duration?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording`,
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
         * room_config
         */
        roomConfig: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=del&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=del&project=vc&resource=room_config&version=v1 document }
             */
            del: async (
                payload?: {
                    data: {
                        scope: number;
                        country_id?: string;
                        district_id?: string;
                        building_id?: string;
                        floor_name?: string;
                        room_id?: string;
                        config: string;
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_configs/del`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=set_checkboard_access_code&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_checkboard_access_code&project=vc&resource=room_config&version=v1 document }
             *
             * 创建签到板部署码
             *
             * 创建一个范围内的签到板部署码
             */
            setCheckboardAccessCode: async (
                payload?: {
                    data: {
                        scope: number;
                        country_id?: string;
                        district_id?: string;
                        building_id?: string;
                        floor_name?: string;
                        room_id?: string;
                        valid_day: number;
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
                            data?: { access_code?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_configs/set_checkboard_access_code`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=set_room_access_code&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_room_access_code&project=vc&resource=room_config&version=v1 document }
             *
             * 创建会议室部署码
             *
             * 创建一个范围内的会议室部署码
             */
            setRoomAccessCode: async (
                payload?: {
                    data: {
                        scope: number;
                        country_id?: string;
                        district_id?: string;
                        building_id?: string;
                        floor_name?: string;
                        room_id?: string;
                        valid_day: number;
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
                            data?: { access_code?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_configs/set_room_access_code`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=query&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=query&project=vc&resource=room_config&version=v1 document }
             *
             * 查询会议室配置
             *
             * 查询一个范围内的会议室配置。
             *
             * 根据查询范围传入对应的参数
             */
            query: async (
                payload?: {
                    params: {
                        scope: number;
                        country_id?: string;
                        district_id?: string;
                        building_id?: string;
                        floor_name?: string;
                        room_id?: string;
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
                                room_background?: string;
                                display_background?: string;
                                digital_signage?: {
                                    if_cover_child_scope?: boolean;
                                    enable?: boolean;
                                    mute?: boolean;
                                    start_display?: number;
                                    stop_display?: number;
                                    materials?: Array<{
                                        id?: string;
                                        name?: string;
                                        material_type?: number;
                                        url?: string;
                                        duration?: number;
                                        cover?: string;
                                        md5?: string;
                                        vid?: string;
                                        size?: string;
                                    }>;
                                };
                                room_box_digital_signage?: {
                                    if_cover_child_scope?: boolean;
                                    enable?: boolean;
                                    mute?: boolean;
                                    start_display?: number;
                                    stop_display?: number;
                                    materials?: Array<{
                                        id?: string;
                                        name?: string;
                                        material_type?: number;
                                        url?: string;
                                        duration?: number;
                                        cover?: string;
                                        md5?: string;
                                        vid?: string;
                                        size?: string;
                                    }>;
                                };
                                room_status?: {
                                    status: boolean;
                                    schedule_status?: boolean;
                                    disable_start_time?: string;
                                    disable_end_time?: string;
                                    disable_reason?: string;
                                    contact_ids?: Array<string>;
                                    disable_notice?: boolean;
                                    resume_notice?: boolean;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_configs/query`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=set&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set&project=vc&resource=room_config&version=v1 document }
             *
             * 设置会议室配置
             *
             * 设置一个范围内的会议室配置。
             *
             * 根据设置范围传入对应的参数
             */
            set: async (
                payload?: {
                    data: {
                        scope: number;
                        country_id?: string;
                        district_id?: string;
                        building_id?: string;
                        floor_name?: string;
                        room_id?: string;
                        room_config: {
                            room_background?: string;
                            display_background?: string;
                            digital_signage?: {
                                if_cover_child_scope?: boolean;
                                enable?: boolean;
                                mute?: boolean;
                                start_display?: number;
                                stop_display?: number;
                                materials?: Array<{
                                    id?: string;
                                    name?: string;
                                    material_type?: number;
                                    url?: string;
                                    duration?: number;
                                    cover?: string;
                                    md5?: string;
                                    vid?: string;
                                    size?: string;
                                }>;
                            };
                            room_box_digital_signage?: {
                                if_cover_child_scope?: boolean;
                                enable?: boolean;
                                mute?: boolean;
                                start_display?: number;
                                stop_display?: number;
                                materials?: Array<{
                                    id?: string;
                                    name?: string;
                                    material_type?: number;
                                    url?: string;
                                    duration?: number;
                                    cover?: string;
                                    md5?: string;
                                    vid?: string;
                                    size?: string;
                                }>;
                            };
                            room_status?: {
                                status: boolean;
                                disable_start_time?: string;
                                disable_end_time?: string;
                                disable_reason?: string;
                                contact_ids?: Array<string>;
                                disable_notice?: boolean;
                                resume_notice?: boolean;
                            };
                        };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_configs/set`,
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
         * reserve
         */
        reserve: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=delete&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=delete&project=vc&resource=reserve&version=v1 document }
             *
             * 删除预约
             *
             * 删除一个预约。
             *
             * 只能删除归属于自己的预约；删除后数据不可恢复
             */
            delete: async (
                payload?: {
                    path?: { reserve_id?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserves/:reserve_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve&version=v1 document }
             *
             * 获取预约
             *
             * 获取一个预约的详情。
             *
             * 只能获取归属于自己的预约
             */
            get: async (
                payload?: {
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { reserve_id?: string };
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
                                reserve?: {
                                    id?: string;
                                    meeting_no?: string;
                                    password?: string;
                                    url?: string;
                                    app_link?: string;
                                    live_link?: string;
                                    end_time?: string;
                                    expire_status?: number;
                                    reserve_user_id?: string;
                                    meeting_settings?: {
                                        topic?: string;
                                        action_permissions?: Array<{
                                            permission: number;
                                            permission_checkers: Array<{
                                                check_field: number;
                                                check_mode: number;
                                                check_list: Array<string>;
                                            }>;
                                        }>;
                                        meeting_initial_type?: number;
                                        meeting_connect?: boolean;
                                        call_setting?: {
                                            callee: {
                                                id?: string;
                                                user_type: number;
                                                pstn_sip_info?: {
                                                    nickname?: string;
                                                    main_address: string;
                                                };
                                            };
                                        };
                                        auto_record?: boolean;
                                        assign_host_list?: Array<{
                                            user_type?: number;
                                            id?: string;
                                        }>;
                                    };
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserves/:reserve_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=update&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=update&project=vc&resource=reserve&version=v1 document }
             *
             * 更新预约
             *
             * 更新一个预约。
             *
             * 只能更新归属于自己的预约，不需要更新的字段不传（如果传空则会被更新为空）；可用于续期操作，到期时间距离当前时间不超过30天
             */
            update: async (
                payload?: {
                    data?: {
                        end_time?: string;
                        meeting_settings?: {
                            topic?: string;
                            action_permissions?: Array<{
                                permission: number;
                                permission_checkers: Array<{
                                    check_field: number;
                                    check_mode: number;
                                    check_list: Array<string>;
                                }>;
                            }>;
                            meeting_initial_type?: number;
                            meeting_connect?: boolean;
                            call_setting?: {
                                callee: {
                                    id?: string;
                                    user_type: number;
                                    pstn_sip_info?: {
                                        nickname?: string;
                                        main_address: string;
                                    };
                                };
                            };
                            auto_record?: boolean;
                            assign_host_list?: Array<{
                                user_type?: number;
                                id?: string;
                            }>;
                            password?: string;
                        };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { reserve_id?: string };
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
                                reserve?: {
                                    id?: string;
                                    meeting_no?: string;
                                    password?: string;
                                    url?: string;
                                    live_link?: string;
                                    end_time?: string;
                                    expire_status?: number;
                                };
                                reserve_correction_check_info?: {
                                    invalid_host_id_list?: Array<string>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserves/:reserve_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=apply&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=apply&project=vc&resource=reserve&version=v1 document }
             *
             * 预约会议
             *
             * 创建一个会议预约。
             *
             * 支持预约最近30天内的会议（到期时间距离当前时间不超过30天），预约到期后会议号将被释放，如需继续使用可通过"更新预约"接口进行续期；预约会议时可配置参会人在会中的权限，以达到控制会议的目的。;;以此方式预约的会议「不会」生成日程，「不会」显示在日历中
             */
            apply: async (
                payload?: {
                    data: {
                        end_time?: string;
                        owner_id?: string;
                        meeting_settings: {
                            topic?: string;
                            action_permissions?: Array<{
                                permission: number;
                                permission_checkers: Array<{
                                    check_field: number;
                                    check_mode: number;
                                    check_list: Array<string>;
                                }>;
                            }>;
                            meeting_initial_type?: number;
                            meeting_connect?: boolean;
                            call_setting?: {
                                callee: {
                                    id?: string;
                                    user_type: number;
                                    pstn_sip_info?: {
                                        nickname?: string;
                                        main_address: string;
                                    };
                                };
                            };
                            auto_record?: boolean;
                            assign_host_list?: Array<{
                                user_type?: number;
                                id?: string;
                            }>;
                            password?: string;
                        };
                    };
                    params?: {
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
                                reserve?: {
                                    id?: string;
                                    meeting_no?: string;
                                    password?: string;
                                    url?: string;
                                    app_link?: string;
                                    live_link?: string;
                                    end_time?: string;
                                };
                                reserve_correction_check_info?: {
                                    invalid_host_id_list?: Array<string>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserves/apply`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=get_active_meeting&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_active_meeting&project=vc&resource=reserve&version=v1 document }
             *
             * 获取活跃会议
             *
             * 获取一个预约的当前活跃会议。
             *
             * 只能获取归属于自己的预约的活跃会议（一个预约最多有一个正在进行中的会议）
             */
            getActiveMeeting: async (
                payload?: {
                    params?: {
                        with_participants?: boolean;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { reserve_id?: string };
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
                                meeting?: {
                                    id?: string;
                                    topic?: string;
                                    url?: string;
                                    meeting_no?: string;
                                    password?: string;
                                    create_time?: string;
                                    start_time?: string;
                                    end_time?: string;
                                    host_user?: {
                                        id?: string;
                                        user_type?: number;
                                    };
                                    meeting_connect?: boolean;
                                    status?: number;
                                    participant_count?: string;
                                    participant_count_accumulated?: string;
                                    participants?: Array<{
                                        id?: string;
                                        first_join_time?: string;
                                        final_leave_time?: string;
                                        in_meeting_duration?: string;
                                        user_type?: number;
                                        is_host?: boolean;
                                        is_cohost?: boolean;
                                        is_external?: boolean;
                                        status?: number;
                                    }>;
                                    ability?: {
                                        use_video?: boolean;
                                        use_audio?: boolean;
                                        use_share_screen?: boolean;
                                        use_follow_screen?: boolean;
                                        use_recording?: boolean;
                                        use_pstn?: boolean;
                                    };
                                    note_id?: string;
                                    app_link?: string;
                                    calendar_event_id?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserves/:reserve_id/get_active_meeting`,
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
         * my_ai_vc_meeting
         */
        myAiVcMeeting: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=get_common_reply&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_common_reply&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 会议内容问答
             */
            getCommonReply: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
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
                                result?: { meeting_content_reply?: string };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/get_common_reply`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=do_operation&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=do_operation&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 会议操作
             */
            doOperation: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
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
                                result?: { meeting_operation_reply?: string };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/do_operation`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=get_todo_task&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_todo_task&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 获取会议待办
             */
            getTodoTask: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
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
                                result?: {
                                    meeting_todo_task_or_fail_reason?: string;
                                    meeting_todo_task?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/get_todo_task`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=seed_ai_pull_data&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=seed_ai_pull_data&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * seed ai获取会议信息
             */
            seedAiPullData: async (
                payload?: {
                    params?: {
                        meeting_id?: string;
                        lan?: string;
                        data_type?: "1" | "2" | "3" | "4" | "5" | "6";
                        extra?: string;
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
                            data?: { result?: string; fail_msg?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/seed_ai_pull_data`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=doc_based_suggest_question&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=doc_based_suggest_question&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             */
            docBasedSuggestQuestion: async (
                payload?: {
                    data?: {
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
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
                                presents?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/doc_based_suggest_question`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=callback&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=callback&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             */
            callback: async (
                payload?: {
                    data?: { message_id?: string; callback_info?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/callback`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=section_summary&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=section_summary&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 获取会议分段纪要
             */
            sectionSummary: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        participant_input?: string;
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
                                result?: {
                                    meeting_recap_or_fail_reason?: string;
                                    meeting_recap?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/section_summary`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=get_recap&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_recap&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 获取会议纪要
             */
            getRecap: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        participant_input?: string;
                        current_im_message_id?: string;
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
                                result?: {
                                    meeting_recap_or_fail_reason?: string;
                                    meeting_recap?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/get_recap`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=fetch_step_summary_stream&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_step_summary_stream&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 流式获取两段式会议总结
             */
            fetchStepSummaryStream: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        participant_input?: string;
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
                                result?: {
                                    meeting_recap_or_fail_reason?: string;
                                    meeting_recap?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/fetch_step_summary_stream`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=fetch_section_summary_stream&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_section_summary_stream&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 流式获取分段会议总结
             */
            fetchSectionSummaryStream: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        participant_input?: string;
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
                                result?: {
                                    meeting_recap_or_fail_reason?: string;
                                    meeting_recap?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/fetch_section_summary_stream`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=fetch_recap_stream&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_recap_stream&project=vc&resource=my_ai_vc_meeting&version=v1 document }
             *
             * 流式获取会议纪要
             */
            fetchRecapStream: async (
                payload?: {
                    data?: {
                        meeting_id?: string;
                        question?: string;
                        lang?: string;
                        scenario_context_schema_version?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            object?: {
                                type?:
                                    | "DOC"
                                    | "USER"
                                    | "EMAIL"
                                    | "MESSAGE"
                                    | "MESSAGE_COLLECTION"
                                    | "TASK"
                                    | "SCHEDULE"
                                    | "MEETING";
                                biz_id?: string;
                            };
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "Meego";
                            extra?: {
                                vc_meeting_id?: string;
                                vc_locale?: string;
                                vc_applink_host?: string;
                                vc_app_version?: string;
                                vc_feature_config?: string;
                                quick_execute_param_rich_tag?: string;
                            };
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        participant_input?: string;
                        current_im_message_id?: string;
                        debug_info_message_id?: string;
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
                                result?: {
                                    meeting_recap_or_fail_reason?: string;
                                    meeting_recap?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/fetch_recap_stream`,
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
         * meeting
         */
        meeting: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=end&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=end&project=vc&resource=meeting&version=v1 document }
             *
             * 结束会议
             *
             * 结束一个进行中的会议。
             *
             * 会议正在进行中，且操作者须具有相应的权限（如果操作者为用户，必须是会中当前主持人）
             */
            end: async (
                payload?: {
                    path?: { meeting_id?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/end`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=kickout&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=kickout&project=vc&resource=meeting&version=v1 document }
             *
             * 移除参会人
             *
             * 将参会人从会议中移除。
             */
            kickout: async (
                payload?: {
                    data: {
                        kickout_users: Array<{
                            id?: string;
                            user_type?: number;
                        }>;
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { meeting_id?: string };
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
                                kickout_results?: Array<{
                                    id?: string;
                                    user_type?: number;
                                    result?: number;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/kickout`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=set_host&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_host&project=vc&resource=meeting&version=v1 document }
             *
             * 设置主持人
             *
             * 设置会议的主持人。
             *
             * 发起设置主持人的操作者必须具有相应的权限（如果操作者为用户，必须是会中当前主持人）；该操作使用CAS并发安全机制，需传入会中当前主持人，如果操作失败可使用返回的最新数据重试
             */
            setHost: async (
                payload?: {
                    data: {
                        host_user: { id?: string; user_type?: number };
                        old_host_user?: { id?: string; user_type?: number };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { meeting_id?: string };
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
                                host_user?: { id?: string; user_type?: number };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/set_host`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=invite&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=invite&project=vc&resource=meeting&version=v1 document }
             *
             * 邀请参会人
             *
             * 邀请参会人进入会议。
             *
             * 发起邀请的操作者必须具有相应的权限并处于会中状态。发起批量邀请时，操作者还须为会议主持人或联席主持人；会议被锁定时，仅主持人可邀请；参会人数达到上限时，邀请失败。
             */
            invite: async (
                payload?: {
                    data: {
                        invitees: Array<{ id?: string; user_type?: number }>;
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { meeting_id?: string };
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
                                invite_results?: Array<{
                                    id?: string;
                                    user_type?: number;
                                    status?: number;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/invite`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=change_name&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=change_name&project=vc&resource=meeting&version=v1 document }
             */
            changeName: async (
                payload?: {
                    data: {
                        change_name_users: Array<{
                            id?: string;
                            user_type?: number;
                            in_meeting_name?: string;
                        }>;
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { meeting_id: string };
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
                                results?: Array<{
                                    id?: string;
                                    user_type?: number;
                                    result?: number;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/change_name`,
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
            listByNoWithIterator: async (
                payload?: {
                    params: {
                        meeting_no: string;
                        start_time: string;
                        end_time: string;
                        page_token?: string;
                        page_size?: number;
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/list_by_no`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                has_more?: boolean;
                                                page_token?: string;
                                                meeting_briefs?: Array<{
                                                    id?: string;
                                                    topic?: string;
                                                    url?: string;
                                                    meeting_no?: string;
                                                    password?: string;
                                                    meeting_connect?: boolean;
                                                    note_id?: string;
                                                    app_link?: string;
                                                    calendar_event_id?: string;
                                                }>;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=list_by_no&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list_by_no&project=vc&resource=meeting&version=v1 document }
             *
             * 获取与会议号关联的会议列表
             *
             * 获取指定时间范围内与会议号关联的会议简要信息列表。
             *
             * 仅支持查询 90 天内的数据。
             */
            listByNo: async (
                payload?: {
                    params: {
                        meeting_no: string;
                        start_time: string;
                        end_time: string;
                        page_token?: string;
                        page_size?: number;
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
                                has_more?: boolean;
                                page_token?: string;
                                meeting_briefs?: Array<{
                                    id?: string;
                                    topic?: string;
                                    url?: string;
                                    meeting_no?: string;
                                    password?: string;
                                    meeting_connect?: boolean;
                                    note_id?: string;
                                    app_link?: string;
                                    calendar_event_id?: string;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/list_by_no`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting&version=v1 document }
             *
             * 获取会议详情
             *
             * 根据会议 ID 获取指定会议的详细信息，包括会议主题、链接、主持人、参会人员、状态、时间信息及关联纪要 ID。
             *
             * 只能获取归属于自己的会议，支持查询最近90天内的会议
             */
            get: async (
                payload?: {
                    params?: {
                        with_participants?: boolean;
                        with_meeting_ability?: boolean;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                        query_mode?: number;
                    };
                    path?: { meeting_id?: string };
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
                                meeting?: {
                                    id?: string;
                                    topic?: string;
                                    url?: string;
                                    meeting_no?: string;
                                    password?: string;
                                    create_time?: string;
                                    start_time?: string;
                                    end_time?: string;
                                    host_user?: {
                                        id?: string;
                                        user_type?: number;
                                    };
                                    meeting_connect?: boolean;
                                    status?: number;
                                    participant_count?: string;
                                    participant_count_accumulated?: string;
                                    participants?: Array<{
                                        id?: string;
                                        first_join_time?: string;
                                        final_leave_time?: string;
                                        in_meeting_duration?: string;
                                        user_type?: number;
                                        is_host?: boolean;
                                        is_cohost?: boolean;
                                        is_external?: boolean;
                                        status?: number;
                                    }>;
                                    ability?: {
                                        use_video?: boolean;
                                        use_audio?: boolean;
                                        use_share_screen?: boolean;
                                        use_follow_screen?: boolean;
                                        use_recording?: boolean;
                                        use_pstn?: boolean;
                                    };
                                    note_id?: string;
                                    app_link?: string;
                                    calendar_event_id?: string;
                                    chat_id?: string;
                                    is_external_to_operator?: boolean;
                                };
                                related_artifacts?: {
                                    note_doc_token?: string;
                                    verbatim_doc_token?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id`,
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
            listWithIterator: async (
                payload?: {
                    params: {
                        room_id?: string;
                        start_time: string;
                        end_time: string;
                        status: number;
                        page_token?: string;
                        page_size?: number;
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                has_more?: boolean;
                                                page_token?: string;
                                                meetings?: Array<{
                                                    id?: string;
                                                    topic?: string;
                                                    meeting_no?: string;
                                                    password?: string;
                                                    start_time?: string;
                                                    end_time?: string;
                                                    meeting_connect?: boolean;
                                                    status?: number;
                                                    participant_count_accumulated?: string;
                                                    note_id?: string;
                                                }>;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=meeting&version=v1 document }
             */
            list: async (
                payload?: {
                    params: {
                        room_id?: string;
                        start_time: string;
                        end_time: string;
                        status: number;
                        page_token?: string;
                        page_size?: number;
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
                                has_more?: boolean;
                                page_token?: string;
                                meetings?: Array<{
                                    id?: string;
                                    topic?: string;
                                    meeting_no?: string;
                                    password?: string;
                                    start_time?: string;
                                    end_time?: string;
                                    meeting_connect?: boolean;
                                    status?: number;
                                    participant_count_accumulated?: string;
                                    note_id?: string;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=subscription&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=subscription&project=vc&resource=meeting&version=v1 document }
             *
             * 订阅会议变更事件
             *
             * 订阅当前用户身份相关的会议资源变更事件。通过指定事件类型，来订阅会议资源不同的事件变更。
             */
            subscription: async (
                payload?: {
                    data?: { event_type?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/subscription`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=unsubscription&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unsubscription&project=vc&resource=meeting&version=v1 document }
             *
             * 取消订阅会议变更事件
             *
             * 取消订阅当前用户身份相关的会议资源变更事件。通过指定事件类型，来取消订阅会议资源对应的事件变更。
             */
            unsubscription: async (
                payload?: {
                    data?: { event_type?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/unsubscription`,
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
            searchWithIterator: async (
                payload?: {
                    data?: {
                        query?: string;
                        meeting_filter?: {
                            organizer_ids?: Array<string>;
                            participant_ids?: Array<string>;
                            open_room_ids?: Array<string>;
                            start_time?: {
                                start_time?: string;
                                end_time?: string;
                            };
                        };
                    };
                    params?: { page_token?: string; page_size?: number };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/search`,
                                path
                            ),
                            method: "POST",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                total?: number;
                                                has_more: boolean;
                                                items?: Array<{
                                                    id?: string;
                                                    display_info?: string;
                                                    meta_data?: {
                                                        app_link?: string;
                                                        avatar?: string;
                                                        description?: string;
                                                    };
                                                }>;
                                                page_token?: string;
                                                notice?: string;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=search&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search&project=vc&resource=meeting&version=v1 document }
             *
             * 搜索会议记录（测试）
             *
             * 根据关键词、时间范围等条件搜索会议记录，返回符合条件的会议列表，包含会议 ID、主题、开始时间及参与者等信息。
             */
            search: async (
                payload?: {
                    data?: {
                        query?: string;
                        meeting_filter?: {
                            organizer_ids?: Array<string>;
                            participant_ids?: Array<string>;
                            open_room_ids?: Array<string>;
                            start_time?: {
                                start_time?: string;
                                end_time?: string;
                            };
                        };
                    };
                    params?: { page_token?: string; page_size?: number };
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
                                has_more: boolean;
                                items?: Array<{
                                    id?: string;
                                    display_info?: string;
                                    meta_data?: {
                                        app_link?: string;
                                        avatar?: string;
                                        description?: string;
                                    };
                                }>;
                                page_token?: string;
                                notice?: string;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/search`,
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
         * my_ai_room
         */
        myAiRoom: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=join_offline_meeting&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join_offline_meeting&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 创建线下会议
             */
            joinOfflineMeeting: async (
                payload?: {
                    data: {
                        room_id?: string;
                        schedule_event_id?: string;
                        request_type: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/join_offline_meeting`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=reserve_instant_event&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=reserve_instant_event&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 预定即时日程
             */
            reserveInstantEvent: async (
                payload?: {
                    data: {
                        room_id?: string;
                        request_type: number;
                        end_time?: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/reserve_instant_event`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=help_scene_type&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=help_scene_type&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 获取帮助指令
             */
            helpSceneType: async (
                payload?: {
                    data: {
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
                        help_request_type: number;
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/help_scene_type`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=join_meeting&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join_meeting&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 加入及创建会议
             */
            joinMeeting: async (
                payload?: {
                    data: {
                        room_id?: string;
                        schedule_event_id?: string;
                        request_type: number;
                        join_meeting_type?: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/join_meeting`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=check_in_schedule&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=check_in_schedule&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 签到日程
             */
            checkInSchedule: async (
                payload?: {
                    data?: {
                        room_id?: string;
                        schedule_id?: string;
                        request_type?: number;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            extra?: { calendar_info?: string };
                        };
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/check_in_schedule`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=exit&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=exit&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 退出
             */
            exit: async (
                payload?: {
                    data: {
                        room_id?: string;
                        request_type: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/exit`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=auto_release_event&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=auto_release_event&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 引导释放
             */
            autoReleaseEvent: async (
                payload?: {
                    data: {
                        schedule_event_id?: string;
                        request_type: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/auto_release_event`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=auto_welcome&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=auto_welcome&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 自动欢迎
             */
            autoWelcome: async (
                payload?: {
                    data: {
                        schedule_event_id?: string;
                        request_type: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/auto_welcome`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=room_calling&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=room_calling&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 呼叫
             */
            roomCalling: async (
                payload?: {
                    data: {
                        targets?: string;
                        request_type: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/room_calling`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=join_meeting_number&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join_meeting_number&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 会议号入会
             */
            joinMeetingNumber: async (
                payload?: {
                    data: {
                        meeting_number?: string;
                        request_type: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/join_meeting_number`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=leave_meeting&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=leave_meeting&project=vc&resource=my_ai_room&version=v1 document }
             *
             * 离开会议
             */
            leaveMeeting: async (
                payload?: {
                    data: {
                        request_type: number;
                        common_param?: {
                            language?: string;
                            utc_offset?: string;
                            room_id?: string;
                            client_version?: string;
                            openapi_history?: {
                                response_type?: number;
                                schedule_event_id?: string;
                                other_msg?: string;
                                oapi_msg?: string;
                            };
                        };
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
                                result?: {
                                    room_reply?: string;
                                    openapi_response?: {
                                        response_type?: number;
                                        schedule_event_id?: string;
                                        other_msg?: string;
                                        oapi_msg?: string;
                                    };
                                };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_room/leave_meeting`,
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
         * my_ai_mm
         */
        myAiMm: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=media_parse&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=media_parse&project=vc&resource=my_ai_mm&version=v1 document }
             */
            mediaParse: async (
                payload?: {
                    data?: {
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "MediaView";
                            session_id?: string;
                            upload_objects?: Array<{
                                biz_id?: string;
                                type?: string;
                            }>;
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        scenario_context_schema_version?: string;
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
                                present?: {
                                    type?: string;
                                    card_template_id?: string;
                                    body?: string;
                                    card_variables?: { content?: string };
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_mm/media_parse`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=extension_boarding&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=extension_boarding&project=vc&resource=my_ai_mm&version=v1 document }
             */
            extensionBoarding: async (
                payload?: {
                    data?: {
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "MediaView";
                            session_id?: string;
                            upload_objects?: Array<{
                                biz_id?: string;
                                type?: string;
                            }>;
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        scenario_context_schema_version?: string;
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
                                present?: {
                                    type?: string;
                                    card_template_id?: string;
                                    body?: string;
                                    card_variables?: { content?: string };
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_mm/extension_boarding`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=query_suggest_context&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=query_suggest_context&project=vc&resource=my_ai_mm&version=v1 document }
             */
            querySuggestContext: async (
                payload?: {
                    params?: { object_token?: string; object_type?: string };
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
                            data?: { title?: string; content?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_mm/query_suggest_context`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=media_bind&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=media_bind&project=vc&resource=my_ai_mm&version=v1 document }
             */
            mediaBind: async (
                payload?: {
                    data?: {
                        message_id?: string;
                        status?: { from_status?: string; to_status?: string };
                        callback_info?: string;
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
                                present?: {
                                    type?: string;
                                    card_template_id?: string;
                                    body?: string;
                                    card_variables?: { content?: string };
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_mm/media_bind`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=query&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=query&project=vc&resource=my_ai_mm&version=v1 document }
             */
            query: async (
                payload?: {
                    data?: {
                        tool_raw_instruction?: string;
                        scenario_context?: {
                            plugins?: Array<{ key?: string }>;
                            work_mode?: number;
                            scenario?:
                                | "IM"
                                | "Doc"
                                | "Sheet"
                                | "Base"
                                | "VC"
                                | "Calendar"
                                | "Email"
                                | "MediaView";
                            session_id?: string;
                            upload_objects?: Array<{
                                biz_id?: string;
                                type?: string;
                            }>;
                            system_info?: {
                                lang?: string;
                                brand?: string;
                                locale?: string;
                                session_id?: string;
                                app_version?: string;
                            };
                        };
                        scenario_context_schema_version?: string;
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
                                present?: {
                                    type?: string;
                                    card_template_id?: string;
                                    body?: string;
                                    card_variables?: { content?: string };
                                    callback_info?: string;
                                };
                                hint?: string;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_mm/query`,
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
         * my_ai_sip
         */
        myAiSip: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_sip&apiName=create_event_card&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create_event_card&project=vc&resource=my_ai_sip&version=v1 document }
             *
             * 生成卡片
             */
            createEventCard: async (
                payload?: {
                    data?: { theme?: string; number?: number; size?: string };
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
                                hint?: string;
                                result?: string;
                                present?: {
                                    type: string;
                                    body: string;
                                    operation_type?: string;
                                    interactable?: boolean;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                    card_template_id?: string;
                                    card_variables?: {
                                        text?: string;
                                        image_key?: string;
                                    };
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_sip/create_event_card`,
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
         * alert
         */
        alert: {
            listWithIterator: async (
                payload?: {
                    params: {
                        start_time: string;
                        end_time: string;
                        query_type?: number;
                        query_value?: string;
                        page_size?: number;
                        page_token?: string;
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/alerts`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                has_more?: boolean;
                                                page_token?: string;
                                                items?: Array<{
                                                    alert_id?: string;
                                                    resource_scope?: string;
                                                    monitor_target?: number;
                                                    alert_strategy?: string;
                                                    alert_time?: string;
                                                    alert_level?: number;
                                                    contacts?: Array<{
                                                        contact_type?: number;
                                                        contact_name?: string;
                                                    }>;
                                                    notifyMethods?: Array<number>;
                                                    alertRule?: string;
                                                    process_time?: string;
                                                    recover_time?: string;
                                                    process_status?: number;
                                                    alert_rule_id?: string;
                                                    monitor_target_room_id?: string;
                                                    monitor_target_room_mac?: string;
                                                }>;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=alert&apiName=list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=alert&version=v1 document }
             *
             * 获取告警记录
             *
             * 获取特定条件下租户的设备告警记录。
             */
            list: async (
                payload?: {
                    params: {
                        start_time: string;
                        end_time: string;
                        query_type?: number;
                        query_value?: string;
                        page_size?: number;
                        page_token?: string;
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
                                has_more?: boolean;
                                page_token?: string;
                                items?: Array<{
                                    alert_id?: string;
                                    resource_scope?: string;
                                    monitor_target?: number;
                                    alert_strategy?: string;
                                    alert_time?: string;
                                    alert_level?: number;
                                    contacts?: Array<{
                                        contact_type?: number;
                                        contact_name?: string;
                                    }>;
                                    notifyMethods?: Array<number>;
                                    alertRule?: string;
                                    process_time?: string;
                                    recover_time?: string;
                                    process_status?: number;
                                    alert_rule_id?: string;
                                    monitor_target_room_id?: string;
                                    monitor_target_room_mac?: string;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/alerts`,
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
         * my_ai_vc
         */
        myAiVc: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=card_callback&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=card_callback&project=vc&resource=my_ai_vc&version=v1 document }
             */
            cardCallback: async (
                payload?: {
                    data?: {
                        open_message_id?: string;
                        open_chat_id?: string;
                        operator_tenant_key?: string;
                        token?: string;
                        action?: {
                            value: { body: string; handle: string };
                            tag: string;
                        };
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc/card_callback`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=start_analysis&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=start_analysis&project=vc&resource=my_ai_vc&version=v1 document }
             *
             * 开始会议分析
             */
            startAnalysis: async (
                payload?: {
                    data: { tool_raw_instruction: string };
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
                                result?: { reply: string };
                                present?: {
                                    type?: string;
                                    body?: string;
                                    interactable?: boolean;
                                    operation_type?: string;
                                    operation_url?: string;
                                    callback_url?: string;
                                    callback_info?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc/start_analysis`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=fetch_meeting_list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_meeting_list&project=vc&resource=my_ai_vc&version=v1 document }
             *
             * 用于获取已经保存的会议列表
             */
            fetchMeetingList: async (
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
                            data?: { meeting_list_url?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc/fetch_meeting_list`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=set_meeting_list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_meeting_list&project=vc&resource=my_ai_vc&version=v1 document }
             *
             * 设置需要分析的会议列表
             */
            setMeetingList: async (
                payload?: {
                    data: { meeting_list_url: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc/set_meeting_list`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=meeting_analyze&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=meeting_analyze&project=vc&resource=my_ai_vc&version=v1 document }
             */
            meetingAnalyze: async (
                payload?: {
                    data?: {
                        objective_check?: {
                            objective_check_types?: Array<number>;
                            objective_check_params?: Array<{
                                params?: Array<number>;
                            }>;
                        };
                        subjective_check?: {
                            key_points?: Array<{
                                name?: string;
                                description?: string;
                            }>;
                            user_input_prompts?: Array<string>;
                        };
                        meeting_ids?: Array<string>;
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
                            data?: { task_id?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc/meeting_analyze`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=fetch_meeting_analyze&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_meeting_analyze&project=vc&resource=my_ai_vc&version=v1 document }
             */
            fetchMeetingAnalyze: async (
                payload?: {
                    data?: { task_id?: string };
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
                                meeting_analyze_status?: number;
                                analyze_outputs?: Array<{
                                    meeting_id?: string;
                                    check_status_code?: number;
                                    objective_check_output?: {
                                        failed_lists?: Array<number>;
                                        status_code?: number;
                                    };
                                    subjective_check_output?: {
                                        keypoints?: Array<string>;
                                        key_point_match_details?: Array<{
                                            key_point_match_details?: Array<{
                                                start_timestamp?: string;
                                                matched_text?: string;
                                            }>;
                                        }>;
                                        user_prompt_outputs?: Array<string>;
                                        status_code?: number;
                                    };
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/my_ai_vc/fetch_meeting_analyze`,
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
         * report
         */
        report: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=report&apiName=get_daily&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_daily&project=vc&resource=report&version=v1 document }
             *
             * 获取会议报告
             *
             * 获取一段时间内组织的每日会议使用报告。
             *
             * 支持最近90天内的数据查询
             */
            getDaily: async (
                payload?: {
                    params: {
                        start_time: string;
                        end_time: string;
                        unit?: number;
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
                                meeting_report?: {
                                    total_meeting_count?: string;
                                    total_meeting_duration?: string;
                                    total_participant_count?: string;
                                    daily_report?: Array<{
                                        date?: string;
                                        meeting_count?: string;
                                        meeting_duration?: string;
                                        participant_count?: string;
                                    }>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reports/get_daily`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=report&apiName=get_top_user&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_top_user&project=vc&resource=report&version=v1 document }
             *
             * 获取 Top 用户列表
             *
             * 获取一段时间内组织内会议使用的 Top 用户列表。
             *
             * 支持最近90天内的数据查询；默认返回前10位，最多可查询前100位
             */
            getTopUser: async (
                payload?: {
                    params: {
                        start_time: string;
                        end_time: string;
                        limit: number;
                        order_by: number;
                        unit?: number;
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
                                top_user_report?: Array<{
                                    id?: string;
                                    name?: string;
                                    user_type?: number;
                                    meeting_count?: string;
                                    meeting_duration?: string;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reports/get_top_user`,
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
         * room
         */
        room: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=search&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search&project=vc&resource=room&version=v1 document }
             *
             * 搜索会议室
             *
             * 该接口可以用来搜索会议室，支持使用关键词进行搜索，也支持使用自定义会议室 ID 进行查询。该接口只会返回用户有预定权限的会议室列表。
             */
            search: async (
                payload?: {
                    data?: {
                        custom_room_ids?: Array<string>;
                        keyword?: string;
                        room_level_id?: string;
                        search_level_name?: boolean;
                        page_size?: number;
                        page_token?: string;
                    };
                    params?: {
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
                                rooms?: Array<{
                                    room_id?: string;
                                    name?: string;
                                    capacity?: number;
                                    description?: string;
                                    display_id?: string;
                                    custom_room_id?: string;
                                    room_level_id?: string;
                                    path?: Array<string>;
                                    room_status?: {
                                        status: boolean;
                                        schedule_status?: boolean;
                                        disable_start_time?: string;
                                        disable_end_time?: string;
                                        disable_reason?: string;
                                        contact_ids?: Array<string>;
                                        disable_notice?: boolean;
                                        resume_notice?: boolean;
                                    };
                                    device?: Array<{ name: string }>;
                                }>;
                                page_token?: string;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/rooms/search`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=mget&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=mget&project=vc&resource=room&version=v1 document }
             *
             * 批量查询会议室详情
             *
             * 该接口可以使用会议室 ID 批量查询会议室详情。
             */
            mget: async (
                payload?: {
                    data: { room_ids: Array<string> };
                    params?: {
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
                                items?: Array<{
                                    room_id?: string;
                                    name?: string;
                                    capacity?: number;
                                    description?: string;
                                    display_id?: string;
                                    custom_room_id?: string;
                                    room_level_id?: string;
                                    path?: Array<string>;
                                    room_status?: {
                                        status: boolean;
                                        schedule_status?: boolean;
                                        disable_start_time?: string;
                                        disable_end_time?: string;
                                        disable_reason?: string;
                                        contact_ids?: Array<string>;
                                        disable_notice?: boolean;
                                        resume_notice?: boolean;
                                    };
                                    device?: Array<{ name: string }>;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/rooms/mget`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=room&version=v1 document }
             *
             * 查询会议室详情
             *
             * 该接口可以使用会议室 ID 查询会议室详情。
             */
            get: async (
                payload?: {
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { room_id: string };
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
                                room?: {
                                    room_id?: string;
                                    name?: string;
                                    capacity?: number;
                                    description?: string;
                                    display_id?: string;
                                    custom_room_id?: string;
                                    room_level_id?: string;
                                    path?: Array<string>;
                                    room_status?: {
                                        status: boolean;
                                        schedule_status?: boolean;
                                        disable_start_time?: string;
                                        disable_end_time?: string;
                                        disable_reason?: string;
                                        contact_ids?: Array<string>;
                                        disable_notice?: boolean;
                                        resume_notice?: boolean;
                                    };
                                    device?: Array<{ name: string }>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/rooms/:room_id`,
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
            listWithIterator: async (
                payload?: {
                    params?: {
                        page_size?: number;
                        page_token?: string;
                        room_level_id?: string;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/rooms`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                rooms?: Array<{
                                                    room_id?: string;
                                                    name?: string;
                                                    capacity?: number;
                                                    description?: string;
                                                    display_id?: string;
                                                    custom_room_id?: string;
                                                    room_level_id?: string;
                                                    path?: Array<string>;
                                                    room_status?: {
                                                        status: boolean;
                                                        schedule_status?: boolean;
                                                        disable_start_time?: string;
                                                        disable_end_time?: string;
                                                        disable_reason?: string;
                                                        contact_ids?: Array<string>;
                                                        disable_notice?: boolean;
                                                        resume_notice?: boolean;
                                                    };
                                                    device?: Array<{
                                                        name: string;
                                                    }>;
                                                }>;
                                                page_token?: string;
                                                has_more?: boolean;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=room&version=v1 document }
             *
             * 查询会议室列表
             *
             * 该接口可以用来查询某个会议室层级下会议室列表。
             */
            list: async (
                payload?: {
                    params?: {
                        page_size?: number;
                        page_token?: string;
                        room_level_id?: string;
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
                                rooms?: Array<{
                                    room_id?: string;
                                    name?: string;
                                    capacity?: number;
                                    description?: string;
                                    display_id?: string;
                                    custom_room_id?: string;
                                    room_level_id?: string;
                                    path?: Array<string>;
                                    room_status?: {
                                        status: boolean;
                                        schedule_status?: boolean;
                                        disable_start_time?: string;
                                        disable_end_time?: string;
                                        disable_reason?: string;
                                        contact_ids?: Array<string>;
                                        disable_notice?: boolean;
                                        resume_notice?: boolean;
                                    };
                                    device?: Array<{ name: string }>;
                                }>;
                                page_token?: string;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/rooms`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=delete&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=delete&project=vc&resource=room&version=v1 document }
             *
             * 删除会议室
             *
             * 该接口可以用来删除某个会议室。
             */
            delete: async (
                payload?: {
                    path: { room_id: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/rooms/:room_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=create&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=vc&resource=room&version=v1 document }
             *
             * 创建会议室
             *
             * 该接口用于创建会议室。
             */
            create: async (
                payload?: {
                    data: {
                        name: string;
                        capacity: number;
                        description?: string;
                        custom_room_id?: string;
                        room_level_id: string;
                        room_status?: {
                            status: boolean;
                            schedule_status?: boolean;
                            disable_start_time?: string;
                            disable_end_time?: string;
                            disable_reason?: string;
                            contact_ids?: Array<string>;
                            disable_notice?: boolean;
                            resume_notice?: boolean;
                        };
                        device?: Array<{ name: string }>;
                    };
                    params?: {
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
                                room?: {
                                    room_id?: string;
                                    name?: string;
                                    capacity?: number;
                                    description?: string;
                                    display_id?: string;
                                    custom_room_id?: string;
                                    room_level_id?: string;
                                    path?: Array<string>;
                                    room_status?: {
                                        status: boolean;
                                        schedule_status?: boolean;
                                        disable_start_time?: string;
                                        disable_end_time?: string;
                                        disable_reason?: string;
                                        contact_ids?: Array<string>;
                                        disable_notice?: boolean;
                                        resume_notice?: boolean;
                                    };
                                    device?: Array<{ name: string }>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/rooms`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=patch&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=room&version=v1 document }
             *
             * 更新会议室
             *
             * 该接口可以用来更新某个会议室的信息。
             */
            patch: async (
                payload?: {
                    data?: {
                        name?: string;
                        capacity?: number;
                        description?: string;
                        custom_room_id?: string;
                        room_level_id?: string;
                        room_status?: {
                            status: boolean;
                            schedule_status?: boolean;
                            disable_start_time?: string;
                            disable_end_time?: string;
                            disable_reason?: string;
                            contact_ids?: Array<string>;
                            disable_notice?: boolean;
                            resume_notice?: boolean;
                        };
                        device?: Array<{ name: string }>;
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { room_id: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/rooms/:room_id`,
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
        },
        /**
         * resource_reservation_list
         */
        resourceReservationList: {
            getWithIterator: async (
                payload?: {
                    params: {
                        room_level_id: string;
                        need_topic?: boolean;
                        start_time: string;
                        end_time: string;
                        room_ids: Array<string>;
                        is_exclude?: boolean;
                        page_size?: number;
                        page_token?: string;
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/resource_reservation_list`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                room_reservation_list?: Array<{
                                                    room_id?: string;
                                                    room_name?: string;
                                                    event_title?: string;
                                                    reserver?: string;
                                                    reserver_user_id?: string;
                                                    department_of_reserver?: string;
                                                    guests_number?: string;
                                                    accepted_number?: string;
                                                    event_start_time?: string;
                                                    event_end_time?: string;
                                                    event_duration?: string;
                                                    reservation_status?: string;
                                                    check_in_device?: string;
                                                    room_check_in_status?: string;
                                                    check_in_time?: string;
                                                    is_release_early?: string;
                                                    releasing_person?: string;
                                                    releasing_time?: string;
                                                }>;
                                                page_token?: string;
                                                has_more?: boolean;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=resource_reservation_list&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=resource_reservation_list&version=v1 document }
             *
             * 查询会议室预定数据
             *
             * 查询会议室预定数据，具体权限要求请参考「资源介绍」。
             */
            get: async (
                payload?: {
                    params: {
                        room_level_id: string;
                        need_topic?: boolean;
                        start_time: string;
                        end_time: string;
                        room_ids: Array<string>;
                        is_exclude?: boolean;
                        page_size?: number;
                        page_token?: string;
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
                                room_reservation_list?: Array<{
                                    room_id?: string;
                                    room_name?: string;
                                    event_title?: string;
                                    reserver?: string;
                                    reserver_user_id?: string;
                                    department_of_reserver?: string;
                                    guests_number?: string;
                                    accepted_number?: string;
                                    event_start_time?: string;
                                    event_end_time?: string;
                                    event_duration?: string;
                                    reservation_status?: string;
                                    check_in_device?: string;
                                    room_check_in_status?: string;
                                    check_in_time?: string;
                                    is_release_early?: string;
                                    releasing_person?: string;
                                    releasing_time?: string;
                                }>;
                                page_token?: string;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/resource_reservation_list`,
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
         * participant_quality_list
         */
        participantQualityList: {
            getWithIterator: async (
                payload?: {
                    params: {
                        meeting_start_time: string;
                        meeting_end_time: string;
                        meeting_no: string;
                        join_time: string;
                        user_id?: string;
                        room_id?: string;
                        page_size?: number;
                        page_token?: string;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/participant_quality_list`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                participant_quality_list?: Array<{
                                                    network?: {
                                                        time?: string;
                                                        network_delay?: string;
                                                        bitrate_received?: string;
                                                        packet_loss_avg_received?: string;
                                                        packet_loss_max_received?: string;
                                                        bitrate_sent?: string;
                                                        packet_loss_avg_sent?: string;
                                                        packet_loss_max_sent?: string;
                                                    };
                                                    audio?: {
                                                        time?: string;
                                                        mic_input_volume?: string;
                                                        speaker_volume?: string;
                                                        bitrate_received?: string;
                                                        latency_received?: string;
                                                        jitter_received?: string;
                                                        bitrate_sent?: string;
                                                        latency_sent?: string;
                                                        jitter_sent?: string;
                                                    };
                                                    video?: {
                                                        time?: string;
                                                        bitrate_received?: string;
                                                        latency_received?: string;
                                                        jitter_received?: string;
                                                        maximum_resolution_received?: string;
                                                        framerate_received?: string;
                                                        bitrate_sent?: string;
                                                        latency_sent?: string;
                                                        jitter_sent?: string;
                                                        maximum_resolution_sent?: string;
                                                        framerate_sent?: string;
                                                    };
                                                    screen_sharing?: {
                                                        time?: string;
                                                        bitrate_received?: string;
                                                        latency_received?: string;
                                                        jitter_received?: string;
                                                        maximum_resolution_received?: string;
                                                        framerate_received?: string;
                                                        bitrate_sent?: string;
                                                        latency_sent?: string;
                                                        jitter_sent?: string;
                                                        maximum_resolution_sent?: string;
                                                        framerate_sent?: string;
                                                    };
                                                    cpu_usage?: {
                                                        time?: string;
                                                        client_avg_cpu_usage?: string;
                                                        client_max_cpu_usage?: string;
                                                        system_avg_cpu_usage?: string;
                                                        system_max_cpu_usage?: string;
                                                    };
                                                }>;
                                                page_token?: string;
                                                has_more?: boolean;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=participant_quality_list&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=participant_quality_list&version=v1 document }
             *
             * 查询参会人会议质量数据
             *
             * 查询参会人会议质量数据（仅支持已结束会议），具体权限要求请参考「资源介绍」。
             */
            get: async (
                payload?: {
                    params: {
                        meeting_start_time: string;
                        meeting_end_time: string;
                        meeting_no: string;
                        join_time: string;
                        user_id?: string;
                        room_id?: string;
                        page_size?: number;
                        page_token?: string;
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
                                participant_quality_list?: Array<{
                                    network?: {
                                        time?: string;
                                        network_delay?: string;
                                        bitrate_received?: string;
                                        packet_loss_avg_received?: string;
                                        packet_loss_max_received?: string;
                                        bitrate_sent?: string;
                                        packet_loss_avg_sent?: string;
                                        packet_loss_max_sent?: string;
                                    };
                                    audio?: {
                                        time?: string;
                                        mic_input_volume?: string;
                                        speaker_volume?: string;
                                        bitrate_received?: string;
                                        latency_received?: string;
                                        jitter_received?: string;
                                        bitrate_sent?: string;
                                        latency_sent?: string;
                                        jitter_sent?: string;
                                    };
                                    video?: {
                                        time?: string;
                                        bitrate_received?: string;
                                        latency_received?: string;
                                        jitter_received?: string;
                                        maximum_resolution_received?: string;
                                        framerate_received?: string;
                                        bitrate_sent?: string;
                                        latency_sent?: string;
                                        jitter_sent?: string;
                                        maximum_resolution_sent?: string;
                                        framerate_sent?: string;
                                    };
                                    screen_sharing?: {
                                        time?: string;
                                        bitrate_received?: string;
                                        latency_received?: string;
                                        jitter_received?: string;
                                        maximum_resolution_received?: string;
                                        framerate_received?: string;
                                        bitrate_sent?: string;
                                        latency_sent?: string;
                                        jitter_sent?: string;
                                        maximum_resolution_sent?: string;
                                        framerate_sent?: string;
                                    };
                                    cpu_usage?: {
                                        time?: string;
                                        client_avg_cpu_usage?: string;
                                        client_max_cpu_usage?: string;
                                        system_avg_cpu_usage?: string;
                                        system_max_cpu_usage?: string;
                                    };
                                }>;
                                page_token?: string;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/participant_quality_list`,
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
         * room_level
         */
        roomLevel: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=mget&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=mget&project=vc&resource=room_level&version=v1 document }
             *
             * 批量查询会议室层级详情
             *
             * 该接口可以使用会议室层级 ID 批量查询会议室层级详情。
             */
            mget: async (
                payload?: {
                    data: { level_ids: Array<string> };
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
                                    room_level_id?: string;
                                    name?: string;
                                    parent_id?: string;
                                    path?: Array<string>;
                                    has_child?: boolean;
                                    custom_group_id?: string;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_levels/mget`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=room_level&version=v1 document }
             *
             * 查询会议室层级详情
             *
             * 该接口可以使用会议室层级 ID 查询会议室层级详情。
             */
            get: async (
                payload?: {
                    path: { room_level_id: string };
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
                                room_level?: {
                                    room_level_id?: string;
                                    name?: string;
                                    parent_id?: string;
                                    path?: Array<string>;
                                    has_child?: boolean;
                                    custom_group_id?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_levels/:room_level_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=search&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search&project=vc&resource=room_level&version=v1 document }
             *
             * 搜索会议室层级
             *
             * 该接口可以用来搜索会议室层级，支持使用自定义会议室层级 ID 进行查询。
             */
            search: async (
                payload?: {
                    params: { custom_level_ids: string };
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
                            data?: { level_ids?: Array<string> };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_levels/search`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=del&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=del&project=vc&resource=room_level&version=v1 document }
             *
             * 删除会议室层级
             *
             * 该接口可以用来删除某个会议室层级。
             */
            del: async (
                payload?: {
                    data: { room_level_id: string; delete_child?: boolean };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_levels/del`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=patch&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=room_level&version=v1 document }
             *
             * 更新会议室层级
             *
             * 该接口可以用来更新某个会议室层级的信息。
             */
            patch: async (
                payload?: {
                    data: {
                        name: string;
                        parent_id: string;
                        custom_group_id?: string;
                    };
                    path: { room_level_id: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_levels/:room_level_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=create&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=vc&resource=room_level&version=v1 document }
             *
             * 创建会议室层级
             *
             * 该接口用于创建会议室层级。
             */
            create: async (
                payload?: {
                    data: {
                        name: string;
                        parent_id: string;
                        custom_group_id?: string;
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
                                room_level?: {
                                    room_level_id?: string;
                                    name?: string;
                                    parent_id?: string;
                                    path?: Array<string>;
                                    has_child?: boolean;
                                    custom_group_id?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_levels`,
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
            listWithIterator: async (
                payload?: {
                    params?: {
                        room_level_id?: string;
                        page_size?: number;
                        page_token?: string;
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_levels`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                items?: Array<{
                                                    room_level_id?: string;
                                                    name?: string;
                                                    parent_id?: string;
                                                    path?: Array<string>;
                                                    has_child?: boolean;
                                                    custom_group_id?: string;
                                                }>;
                                                page_token?: string;
                                                has_more?: boolean;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=room_level&version=v1 document }
             *
             * 查询会议室层级列表
             *
             * 该接口用来查询某个会议室层级下的子层级列表。
             */
            list: async (
                payload?: {
                    params?: {
                        room_level_id?: string;
                        page_size?: number;
                        page_token?: string;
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
                                items?: Array<{
                                    room_level_id?: string;
                                    name?: string;
                                    parent_id?: string;
                                    path?: Array<string>;
                                    has_child?: boolean;
                                    custom_group_id?: string;
                                }>;
                                page_token?: string;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/room_levels`,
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
         * scope_config
         */
        scopeConfig: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=scope_config&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=scope_config&version=v1 document }
             *
             * 查询会议室配置
             *
             * 该接口可以用来查询某个会议层级范围下或者某个会议室的配置。
             */
            get: async (
                payload?: {
                    params: {
                        scope_type: number;
                        scope_id: string;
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
                                current_config?: {
                                    scope_type: number;
                                    scope_id: string;
                                    scope_config?: {
                                        room_background?: string;
                                        display_background?: string;
                                        digital_signage?: {
                                            if_cover_child_scope?: boolean;
                                            enable?: boolean;
                                            mute?: boolean;
                                            start_display?: number;
                                            stop_display?: number;
                                            materials?: Array<{
                                                id?: string;
                                                name?: string;
                                                material_type?: number;
                                                url?: string;
                                                duration?: number;
                                                cover?: string;
                                                md5?: string;
                                                vid?: string;
                                                size?: string;
                                            }>;
                                        };
                                        room_box_digital_signage?: {
                                            if_cover_child_scope?: boolean;
                                            enable?: boolean;
                                            mute?: boolean;
                                            start_display?: number;
                                            stop_display?: number;
                                            materials?: Array<{
                                                id?: string;
                                                name?: string;
                                                material_type?: number;
                                                url?: string;
                                                duration?: number;
                                                cover?: string;
                                                md5?: string;
                                                vid?: string;
                                                size?: string;
                                            }>;
                                        };
                                        room_status?: {
                                            status: boolean;
                                            schedule_status?: boolean;
                                            disable_start_time?: string;
                                            disable_end_time?: string;
                                            disable_reason?: string;
                                            contact_ids?: Array<string>;
                                            disable_notice?: boolean;
                                            resume_notice?: boolean;
                                        };
                                    };
                                };
                                origin_configs?: Array<{
                                    scope_type: number;
                                    scope_id: string;
                                    scope_config?: {
                                        room_background?: string;
                                        display_background?: string;
                                        digital_signage?: {
                                            if_cover_child_scope?: boolean;
                                            enable?: boolean;
                                            mute?: boolean;
                                            start_display?: number;
                                            stop_display?: number;
                                            materials?: Array<{
                                                id?: string;
                                                name?: string;
                                                material_type?: number;
                                                url?: string;
                                                duration?: number;
                                                cover?: string;
                                                md5?: string;
                                                vid?: string;
                                                size?: string;
                                            }>;
                                        };
                                        room_box_digital_signage?: {
                                            if_cover_child_scope?: boolean;
                                            enable?: boolean;
                                            mute?: boolean;
                                            start_display?: number;
                                            stop_display?: number;
                                            materials?: Array<{
                                                id?: string;
                                                name?: string;
                                                material_type?: number;
                                                url?: string;
                                                duration?: number;
                                                cover?: string;
                                                md5?: string;
                                                vid?: string;
                                                size?: string;
                                            }>;
                                        };
                                        room_status?: {
                                            status: boolean;
                                            schedule_status?: boolean;
                                            disable_start_time?: string;
                                            disable_end_time?: string;
                                            disable_reason?: string;
                                            contact_ids?: Array<string>;
                                            disable_notice?: boolean;
                                            resume_notice?: boolean;
                                        };
                                    };
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/scope_config`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=scope_config&apiName=create&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=vc&resource=scope_config&version=v1 document }
             *
             * 设置会议室配置
             *
             * 该接口可以用来设置某个会议层级范围下或者某个会议室的配置。
             */
            create: async (
                payload?: {
                    data: {
                        scope_type: number;
                        scope_id: string;
                        scope_config?: {
                            room_background?: string;
                            display_background?: string;
                            digital_signage?: {
                                if_cover_child_scope?: boolean;
                                enable?: boolean;
                                mute?: boolean;
                                start_display?: number;
                                stop_display?: number;
                                materials?: Array<{
                                    id?: string;
                                    name?: string;
                                    material_type?: number;
                                    url?: string;
                                    duration?: number;
                                    cover?: string;
                                    md5?: string;
                                    vid?: string;
                                    size?: string;
                                }>;
                            };
                            room_box_digital_signage?: {
                                if_cover_child_scope?: boolean;
                                enable?: boolean;
                                mute?: boolean;
                                start_display?: number;
                                stop_display?: number;
                                materials?: Array<{
                                    id?: string;
                                    name?: string;
                                    material_type?: number;
                                    url?: string;
                                    duration?: number;
                                    cover?: string;
                                    md5?: string;
                                    vid?: string;
                                    size?: string;
                                }>;
                            };
                            room_status?: {
                                status: boolean;
                                schedule_status?: boolean;
                                disable_start_time?: string;
                                disable_end_time?: string;
                                disable_reason?: string;
                                contact_ids?: Array<string>;
                                disable_notice?: boolean;
                                resume_notice?: boolean;
                            };
                        };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/scope_config`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=scope_config&apiName=access_code&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=access_code&project=vc&resource=scope_config&version=v1 document }
             *
             * 创建部署码
             *
             * 该接口可以用来创建会议室或者签到板的部署码。
             */
            accessCode: async (
                payload?: {
                    data: {
                        scope_type: number;
                        scope_id: string;
                        valid_day: number;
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
                            data?: { access_code: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/scope_config/access_code`,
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
         * reserve_config.form
         */
        reserveConfigForm: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.form&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve_config.form&version=v1 document }
             *
             * 查询会议室预定表单
             *
             * 查询会议室预定表单。
             */
            get: async (
                payload?: {
                    params: {
                        scope_type: number;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { reserve_config_id?: string };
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
                                reserve_form_config: {
                                    if_cover_child_scope?: boolean;
                                    reserve_form: boolean;
                                    notified_users?: Array<{
                                        user_id: string;
                                        user_name?: string;
                                    }>;
                                    notified_time?: number;
                                    time_unit?: number;
                                    custom_list?: Array<{
                                        custom_type: number;
                                        key: string;
                                        need_fill: boolean;
                                        title: string;
                                        placeholder?: string;
                                        options?: Array<{
                                            text: string;
                                            key: string;
                                            is_other?: boolean;
                                        }>;
                                        conditions?: Array<{
                                            custom_key?: string;
                                            option_keys?: Array<string>;
                                        }>;
                                    }>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/form`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.form&apiName=patch&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config.form&version=v1 document }
             *
             * 更新会议室预定表单
             *
             * 更新会议室预定表单。
             */
            patch: async (
                payload?: {
                    data: {
                        scope_type: number;
                        reserve_form_config: {
                            if_cover_child_scope?: boolean;
                            reserve_form: boolean;
                            notified_users?: Array<{
                                user_id: string;
                                user_name?: string;
                            }>;
                            notified_time?: number;
                            time_unit?: number;
                            custom_list?: Array<{
                                custom_type: number;
                                key: string;
                                need_fill: boolean;
                                title: string;
                                placeholder?: string;
                                options?: Array<{
                                    text: string;
                                    key: string;
                                    is_other?: boolean;
                                }>;
                                conditions?: Array<{
                                    custom_key?: string;
                                    option_keys?: Array<string>;
                                }>;
                            }>;
                        };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { reserve_config_id?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/form`,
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
        },
        /**
         * reserve_config.admin
         */
        reserveConfigAdmin: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.admin&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve_config.admin&version=v1 document }
             *
             * 查询会议室预定管理员
             *
             * 查询会议室预定管理员。
             */
            get: async (
                payload?: {
                    params: {
                        scope_type: number;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { reserve_config_id?: string };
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
                                reserve_admin_config: {
                                    depts?: Array<{
                                        department_id: string;
                                        department_name?: string;
                                    }>;
                                    users?: Array<{
                                        user_id: string;
                                        user_name?: string;
                                    }>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/admin`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.admin&apiName=patch&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config.admin&version=v1 document }
             *
             * 更新会议室预定管理员
             *
             * 更新会议室预定管理员。
             */
            patch: async (
                payload?: {
                    data: {
                        scope_type: number;
                        reserve_admin_config: {
                            depts?: Array<{
                                department_id: string;
                                department_name?: string;
                            }>;
                            users?: Array<{
                                user_id: string;
                                user_name?: string;
                            }>;
                        };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path?: { reserve_config_id?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/admin`,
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
        },
        /**
         * reserve_config.disable_inform
         */
        reserveConfigDisableInform: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.disable_inform&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve_config.disable_inform&version=v1 document }
             *
             * 查询禁用状态变更通知
             *
             * 查询禁用状态变更通知
             */
            get: async (
                payload?: {
                    params: {
                        scope_type: number;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { reserve_config_id: string };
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
                                disable_inform?: {
                                    if_cover_child_scope?: boolean;
                                    if_inform: boolean;
                                    informed_users?: Array<{
                                        user_id: string;
                                        user_name?: string;
                                    }>;
                                    informed_depts?: Array<{
                                        department_id: string;
                                        department_name?: string;
                                    }>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/disable_inform`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.disable_inform&apiName=patch&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config.disable_inform&version=v1 document }
             *
             * 更新禁用状态变更通知
             *
             * 更新禁用状态变更通知
             */
            patch: async (
                payload?: {
                    data: {
                        scope_type: number;
                        disable_inform: {
                            if_cover_child_scope?: boolean;
                            if_inform: boolean;
                            informed_users?: Array<{
                                user_id: string;
                                user_name?: string;
                            }>;
                            informed_depts?: Array<{
                                department_id: string;
                                department_name?: string;
                            }>;
                        };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { reserve_config_id: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/disable_inform`,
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
        },
        /**
         * reserve_config
         */
        reserveConfig: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config&apiName=patch&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config&version=v1 document }
             *
             * 更新会议室预定限制
             *
             * 更新会议室预定限制。
             */
            patch: async (
                payload?: {
                    data: {
                        scope_type: string;
                        approval_config?: {
                            approval_switch?: number;
                            approval_condition?: number;
                            meeting_duration?: number;
                            approvers?: Array<{
                                user_id: string;
                                user_name?: string;
                            }>;
                        };
                        time_config?: {
                            if_cover_child_scope?: boolean;
                            time_switch: number;
                            days_in_advance?: number;
                            opening_hour?: string;
                            start_time?: string;
                            end_time?: string;
                            max_duration?: number;
                        };
                        reserve_scope_config?: {
                            if_cover_child_scope?: boolean;
                            allow_all_users?: number;
                            allow_users?: Array<{
                                user_id: string;
                                user_name?: string;
                            }>;
                            allow_depts?: Array<{
                                department_id: string;
                                department_name?: string;
                            }>;
                        };
                    };
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { reserve_config_id: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config&apiName=reserve_scope&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=reserve_scope&project=vc&resource=reserve_config&version=v1 document }
             *
             * 查询会议室预定限制
             *
             * 查询会议室预定限制。
             */
            reserveScope: async (
                payload?: {
                    params: {
                        scope_id: string;
                        scope_type: string;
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
                                approve_config?: {
                                    approval_switch?: number;
                                    approval_condition?: number;
                                    meeting_duration?: number;
                                    approvers?: Array<{
                                        user_id: string;
                                        user_name?: string;
                                    }>;
                                };
                                time_config?: {
                                    if_cover_child_scope?: boolean;
                                    time_switch: number;
                                    days_in_advance?: number;
                                    opening_hour?: string;
                                    start_time?: string;
                                    end_time?: string;
                                    max_duration?: number;
                                };
                                reserve_scope_config?: {
                                    if_cover_child_scope?: boolean;
                                    allow_all_users?: number;
                                    allow_users?: Array<{
                                        user_id: string;
                                        user_name?: string;
                                    }>;
                                    allow_depts?: Array<{
                                        department_id: string;
                                        department_name?: string;
                                    }>;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/reserve_configs/reserve_scope`,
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
         * export
         */
        export: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=export&version=v1 document }
             *
             * 查询导出任务结果
             *
             * 查看异步导出的进度。
             */
            get: async (
                payload?: {
                    path?: { task_id?: string };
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
                                status: number;
                                url?: string;
                                file_token?: string;
                                fail_msg?: string;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/exports/:task_id`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=download&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=download&project=vc&resource=export&version=v1 document }
             *
             * 下载导出文件
             *
             * 下载导出文件。
             */
            download: async (
                payload?: {
                    params: { file_token: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const res = await this.httpInstance
                    .request<any, any>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/exports/download`,
                            path
                        ),
                        method: "GET",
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=resource_reservation_list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=resource_reservation_list&project=vc&resource=export&version=v1 document }
             *
             * 导出会议室预定数据
             *
             * 导出会议室预定数据，具体权限要求请参考「资源介绍」。
             */
            resourceReservationList: async (
                payload?: {
                    data: {
                        room_level_id: string;
                        need_topic?: boolean;
                        start_time: string;
                        end_time: string;
                        room_ids?: Array<string>;
                        is_exclude?: boolean;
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
                            data?: { task_id?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/exports/resource_reservation_list`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=participant_quality_list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=participant_quality_list&project=vc&resource=export&version=v1 document }
             *
             * 导出参会人会议质量数据
             *
             * 导出某场会议某个参会人的音视频&共享质量数据;（仅支持已结束会议），具体权限要求请参考「资源介绍」。
             */
            participantQualityList: async (
                payload?: {
                    data: {
                        meeting_start_time: string;
                        meeting_end_time: string;
                        meeting_no: string;
                        join_time: string;
                        user_id?: string;
                        room_id?: string;
                    };
                    params?: {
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
                            data?: { task_id?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/exports/participant_quality_list`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=participant_list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=participant_list&project=vc&resource=export&version=v1 document }
             *
             * 导出参会人明细
             *
             * 导出某个会议的参会人详情列表，具体权限要求请参考「资源介绍」。
             */
            participantList: async (
                payload?: {
                    data: {
                        meeting_start_time: string;
                        meeting_end_time: string;
                        meeting_status?: number;
                        meeting_no: string;
                        user_id?: string;
                        room_id?: string;
                    };
                    params?: {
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
                            data?: { task_id?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/exports/participant_list`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=meeting_list&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=meeting_list&project=vc&resource=export&version=v1 document }
             *
             * 导出会议明细
             *
             * 导出会议明细，具体权限要求请参考资源介绍。
             */
            meetingList: async (
                payload?: {
                    data: {
                        start_time: string;
                        end_time: string;
                        meeting_status?: number;
                        meeting_no?: string;
                        user_id?: string;
                        room_id?: string;
                        meeting_type?: number;
                    };
                    params?: {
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
                            data?: { task_id?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/exports/meeting_list`,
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
         * meeting_list
         */
        meetingList: {
            getWithIterator: async (
                payload?: {
                    params: {
                        start_time: string;
                        end_time: string;
                        meeting_status?: number;
                        meeting_no?: string;
                        user_id?: string;
                        room_id?: string;
                        meeting_type?: number;
                        page_size?: number;
                        page_token?: string;
                        include_external_meetings?: boolean;
                        include_webinar?: boolean;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meeting_list`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                meeting_list?: Array<{
                                                    meeting_id?: string;
                                                    meeting_topic?: string;
                                                    meeting_type?: number;
                                                    organizer?: string;
                                                    department?: string;
                                                    user_id?: string;
                                                    employee_id?: string;
                                                    email?: string;
                                                    mobile?: string;
                                                    meeting_start_time?: string;
                                                    meeting_end_time?: string;
                                                    meeting_duration?: string;
                                                    number_of_participants?: string;
                                                    number_of_devices?: string;
                                                    audio?: boolean;
                                                    video?: boolean;
                                                    sharing?: boolean;
                                                    recording?: boolean;
                                                    telephone?: boolean;
                                                    reserved_rooms?: Array<{
                                                        room_id?: string;
                                                        room_name?: string;
                                                    }>;
                                                    has_related_document?: boolean;
                                                    ai_note?: boolean;
                                                    is_external?: boolean;
                                                    meeting_subtype?: number;
                                                    meeting_instance_id?: string;
                                                    number_of_webinar_viewers?: string;
                                                }>;
                                                page_token?: string;
                                                has_more?: boolean;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting_list&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting_list&version=v1 document }
             *
             * 查询会议明细
             *
             * 查询会议明细，具体权限要求请参考[资源介绍](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/meeting-room-data/resource-introduction)
             *
             * **说明**;;本接口适用于查询 **进行中** 或者 **已结束** 的会议明细。
             */
            get: async (
                payload?: {
                    params: {
                        start_time: string;
                        end_time: string;
                        meeting_status?: number;
                        meeting_no?: string;
                        user_id?: string;
                        room_id?: string;
                        meeting_type?: number;
                        page_size?: number;
                        page_token?: string;
                        include_external_meetings?: boolean;
                        include_webinar?: boolean;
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
                                meeting_list?: Array<{
                                    meeting_id?: string;
                                    meeting_topic?: string;
                                    meeting_type?: number;
                                    organizer?: string;
                                    department?: string;
                                    user_id?: string;
                                    employee_id?: string;
                                    email?: string;
                                    mobile?: string;
                                    meeting_start_time?: string;
                                    meeting_end_time?: string;
                                    meeting_duration?: string;
                                    number_of_participants?: string;
                                    number_of_devices?: string;
                                    audio?: boolean;
                                    video?: boolean;
                                    sharing?: boolean;
                                    recording?: boolean;
                                    telephone?: boolean;
                                    reserved_rooms?: Array<{
                                        room_id?: string;
                                        room_name?: string;
                                    }>;
                                    has_related_document?: boolean;
                                    ai_note?: boolean;
                                    is_external?: boolean;
                                    meeting_subtype?: number;
                                    meeting_instance_id?: string;
                                    number_of_webinar_viewers?: string;
                                }>;
                                page_token?: string;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meeting_list`,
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
         * participant_list
         */
        participantList: {
            getWithIterator: async (
                payload?: {
                    params: {
                        meeting_start_time: string;
                        meeting_end_time: string;
                        meeting_status?: number;
                        meeting_no: string;
                        user_id?: string;
                        room_id?: string;
                        page_size?: number;
                        page_token?: string;
                        webinar_user_role?: string;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/participant_list`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                participants?: Array<{
                                                    participant_name?: string;
                                                    department?: string;
                                                    user_id?: string;
                                                    meeting_room_id?: string;
                                                    employee_id?: string;
                                                    phone?: string;
                                                    email?: string;
                                                    device?: string;
                                                    app_version?: string;
                                                    public_ip?: string;
                                                    internal_ip?: string;
                                                    use_rtc_proxy?: boolean;
                                                    location?: string;
                                                    network_type?: string;
                                                    protocol?: string;
                                                    microphone?: string;
                                                    speaker?: string;
                                                    camera?: string;
                                                    audio?: boolean;
                                                    video?: boolean;
                                                    sharing?: boolean;
                                                    join_time?: string;
                                                    leave_time?: string;
                                                    time_in_meeting?: string;
                                                    leave_reason?: string;
                                                    accept_status?: number;
                                                    is_external?: boolean;
                                                    webinar_user_role?: string;
                                                }>;
                                                page_token?: string;
                                                has_more?: boolean;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=participant_list&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=participant_list&version=v1 document }
             *
             * 查询参会人明细
             *
             * 查询参会人明细，具体权限要求请参考[资源介绍](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/meeting-room-data/resource-introduction)
             */
            get: async (
                payload?: {
                    params: {
                        meeting_start_time: string;
                        meeting_end_time: string;
                        meeting_status?: number;
                        meeting_no: string;
                        user_id?: string;
                        room_id?: string;
                        page_size?: number;
                        page_token?: string;
                        webinar_user_role?: string;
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
                                participants?: Array<{
                                    participant_name?: string;
                                    department?: string;
                                    user_id?: string;
                                    meeting_room_id?: string;
                                    employee_id?: string;
                                    phone?: string;
                                    email?: string;
                                    device?: string;
                                    app_version?: string;
                                    public_ip?: string;
                                    internal_ip?: string;
                                    use_rtc_proxy?: boolean;
                                    location?: string;
                                    network_type?: string;
                                    protocol?: string;
                                    microphone?: string;
                                    speaker?: string;
                                    camera?: string;
                                    audio?: boolean;
                                    video?: boolean;
                                    sharing?: boolean;
                                    join_time?: string;
                                    leave_time?: string;
                                    time_in_meeting?: string;
                                    leave_reason?: string;
                                    accept_status?: number;
                                    is_external?: boolean;
                                    webinar_user_role?: string;
                                }>;
                                page_token?: string;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/participant_list`,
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
         * meeting.pull_subtitle
         */
        meetingPullSubtitle: {
            getWithIterator: async (
                payload?: {
                    params: {
                        uid: string;
                        page_token?: string;
                        page_size?: string;
                        did: string;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { meeting_id: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/pull_subtitle`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                has_more?: boolean;
                                                page_token?: string;
                                                meeting_subtitles?: Array<{
                                                    seg_id?: number;
                                                    subtitle?: {
                                                        content?: string;
                                                        language?: string;
                                                        speaker_user_id?: number;
                                                        speaker_device_id?: number;
                                                        ssd_speaker?: {
                                                            user_id?: string;
                                                            speaker_id?: number;
                                                            speaker_id_type?: number;
                                                        };
                                                    };
                                                }>;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.pull_subtitle&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting.pull_subtitle&version=v1 document }
             *
             * 获取会议或录音字幕
             *
             * 支持视频会议、妙记录音场景。可通过会议编号、订阅用户、订阅设备作为查询条件，获取目标字幕内容。
             */
            get: async (
                payload?: {
                    params: {
                        uid: string;
                        page_token?: string;
                        page_size?: string;
                        did: string;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { meeting_id: string };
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
                                has_more?: boolean;
                                page_token?: string;
                                meeting_subtitles?: Array<{
                                    seg_id?: number;
                                    subtitle?: {
                                        content?: string;
                                        language?: string;
                                        speaker_user_id?: number;
                                        speaker_device_id?: number;
                                        ssd_speaker?: {
                                            user_id?: string;
                                            speaker_id?: number;
                                            speaker_id_type?: number;
                                        };
                                    };
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/pull_subtitle`,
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
         * note
         */
        note: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=subscription&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=subscription&project=vc&resource=note&version=v1 document }
             *
             * 订阅纪要变更事件
             *
             * 订阅当前用户身份相关的纪要资源变更事件。通过指定事件类型，来订阅纪要资源不同的事件变更。
             */
            subscription: async (
                payload?: {
                    data?: { event_type?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/notes/subscription`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=unsubscription&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unsubscription&project=vc&resource=note&version=v1 document }
             *
             * 取消订阅纪要变更事件
             *
             * 取消订阅当前用户身份相关的纪要资源变更事件。通过指定事件类型，来取消订阅纪要资源对应的事件变更。
             */
            unsubscription: async (
                payload?: {
                    data?: { event_type?: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/notes/unsubscription`,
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
            unifiedNoteTranscriptWithIterator: async (
                payload?: {
                    params?: {
                        format?: string;
                        cursor_id?: string;
                        page_size?: number;
                        locale?: string;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { note_id: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/notes/:note_id/unified_note_transcript`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                transcript?: {
                                                    format?: number;
                                                    plain_text?: string;
                                                    markdown?: string;
                                                    structured_transcript_content?: {
                                                        paragraphs?: Array<{
                                                            speaker?: {
                                                                speaker_id?: string;
                                                                speaker_type?: number;
                                                                speaker_name?: string;
                                                                extra?: {
                                                                    room_name?: string;
                                                                    other_device_user_id?: string;
                                                                    other_device_user_name?: string;
                                                                };
                                                            };
                                                            speak_ms?: number;
                                                            sentences?: Array<{
                                                                sentence_id?: string;
                                                                content: string;
                                                                start_ms?: number;
                                                                stop_ms?: number;
                                                            }>;
                                                        }>;
                                                    };
                                                };
                                                next_cursor_id?: string;
                                                page_size?: number;
                                                has_more?: boolean;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=unified_note_transcript&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unified_note_transcript&project=vc&resource=note&version=v1 document }
             *
             * 获取三合一纪要文档的原始转写记录（支持分页）
             */
            unifiedNoteTranscript: async (
                payload?: {
                    params?: {
                        format?: string;
                        cursor_id?: string;
                        page_size?: number;
                        locale?: string;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { note_id: string };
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
                                transcript?: {
                                    format?: number;
                                    plain_text?: string;
                                    markdown?: string;
                                    structured_transcript_content?: {
                                        paragraphs?: Array<{
                                            speaker?: {
                                                speaker_id?: string;
                                                speaker_type?: number;
                                                speaker_name?: string;
                                                extra?: {
                                                    room_name?: string;
                                                    other_device_user_id?: string;
                                                    other_device_user_name?: string;
                                                };
                                            };
                                            speak_ms?: number;
                                            sentences?: Array<{
                                                sentence_id?: string;
                                                content: string;
                                                start_ms?: number;
                                                stop_ms?: number;
                                            }>;
                                        }>;
                                    };
                                };
                                next_cursor_id?: string;
                                page_size?: number;
                                has_more?: boolean;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/notes/:note_id/unified_note_transcript`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=get&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=note&version=v1 document }
             *
             * 获取纪要详情
             *
             * 获取一篇纪要的详细数据。
             *
             * 只能获取自己可见纪要文档，以及相关联的产物、关联引用信息。
             */
            get: async (
                payload?: {
                    params?: {
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                    path: { note_id: string };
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
                                note?: {
                                    creator_id: string;
                                    create_time: string;
                                    artifacts: Array<{
                                        artifact_type: number;
                                        create_time: string;
                                        doc_token: string;
                                    }>;
                                    references: Array<{
                                        reference_type: number;
                                        doc_token: string;
                                    }>;
                                    note_source?: {
                                        source_type?: string;
                                        source_entity_id?: string;
                                    };
                                    note_display_type?: number;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/notes/:note_id`,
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
         * recording
         */
        recording: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=recording&apiName=unsubscription&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unsubscription&project=vc&resource=recording&version=v1 document }
             *
             * 取消订阅录音事件
             */
            unsubscription: async (
                payload?: {
                    data: { event_type: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/recordings/unsubscription`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=recording&apiName=subscription&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=subscription&project=vc&resource=recording&version=v1 document }
             *
             * 订阅录音事件
             */
            subscription: async (
                payload?: {
                    data: { event_type: string };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                return this.httpInstance
                    .request<any, { code?: number; msg?: string; data?: {} }>({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/recordings/subscription`,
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
         * bot
         */
        bot: {
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=realtime_endpoint&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=realtime_endpoint&project=vc&resource=bot&version=v1 document }
             *
             * 获取会议机器人实时 WebSocket 连接地址
             */
            realtimeEndpoint: async (
                payload?: {
                    params: { meeting_id: string };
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
                                websocket_url?: string;
                                expires_time?: string;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/realtime/endpoint`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=leave&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=leave&project=vc&resource=bot&version=v1 document }
             *
             * 离开会议
             *
             * 机器人可通过会议 ID 主动离开指定的视频会议。调用成功后，将返回该机器人对应的用户信息。
             *
             * 会议 ID 来源：请使用[加入会议](https://open.feishu.cn/document/server-docs/vc-v1/bot/join)接口调用成功后返回的长数字 `meeting_id`，而不是 9 位会议号。
             */
            leave: async (
                payload?: {
                    data: { meeting_id: string };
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
                                leave_user?: {
                                    id?: string;
                                    user_type?: number;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/bots/leave`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=message&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=message&project=vc&resource=bot&version=v1 document }
             *
             * 发送会中消息
             *
             * 向指定的视频会议发送会中消息。
             *
             * 调用前提：机器人需已加入目标会议。请先调用[加入会议](https://open.feishu.cn/document/server-docs/vc-v1/bot/join)接口。
             */
            message: async (
                payload?: {
                    data: {
                        meeting_id: string;
                        msg_type: string;
                        content: string;
                        uuid?: string;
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
                            data?: { uuid?: string };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/bots/message`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=user_active_meeting&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=user_active_meeting&project=vc&resource=bot&version=v1 document }
             *
             * 获取用户活跃会议列表
             *
             * 查询指定用户当前正在参与的所有会议，返回该用户处于活跃状态的会议列表，包含会议号、会议 ID 及会议标题等核心信息。;;
             */
            userActiveMeeting: async (
                payload?: {
                    params?: {
                        user_id?: string;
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
                                meetings?: Array<{
                                    meeting_no?: string;
                                    meeting_id?: string;
                                    meeting_title?: string;
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/bots/user_active_meeting`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=join&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join&project=vc&resource=bot&version=v1 document }
             *
             * 加入会议
             *
             * 通过会议号将机器人加入指定的视频会议。调用成功后会返回会议 ID，该 ID 可用于后续的[离开会议](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/leave)、[发送会中消息](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/message)等操作。
             */
            join: async (
                payload?: {
                    data: {
                        join_type: number;
                        join_identify: { meeting_no?: string };
                        password?: string;
                        call_id?: string;
                        action?: number;
                        enable_lobby?: boolean;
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
                                meeting?: {
                                    id?: string;
                                    meeting_no?: string;
                                    start_time?: string;
                                    topic?: string;
                                };
                                join_user?: { id?: string; user_type?: number };
                                join_status?: number;
                                lobby_meeting?: { meeting_id?: string };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/bots/join`,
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
            eventsWithIterator: async (
                payload?: {
                    params: {
                        meeting_id: string;
                        page_token?: string;
                        start_time?: string;
                        end_time?: string;
                        page_size?: number;
                        user_id_type?: "user_id" | "union_id" | "open_id";
                    };
                },
                options?: IRequestOptions
            ) => {
                const { headers, params, data, path } =
                    await this.formatPayload(payload, options);

                const sendRequest = async (innerPayload: {
                    headers: any;
                    params: any;
                    data: any;
                }) => {
                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/bots/events`,
                                path
                            ),
                            method: "GET",
                            headers: pickBy(innerPayload.headers, identity),
                            params: pickBy(innerPayload.params, identity),
                            data,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                        });
                    return res;
                };

                const Iterable = {
                    async *[Symbol.asyncIterator]() {
                        let hasMore = true;
                        let pageToken;

                        while (hasMore) {
                            try {
                                const res = await sendRequest({
                                    headers,
                                    params: {
                                        ...params,
                                        page_token: pageToken,
                                    },
                                    data,
                                });

                                const {
                                    // @ts-ignore
                                    has_more,
                                    // @ts-ignore
                                    page_token,
                                    // @ts-ignore
                                    next_page_token,
                                    ...rest
                                } =
                                    (
                                        res as {
                                            code?: number;
                                            msg?: string;
                                            data?: {
                                                has_more?: boolean;
                                                page_token?: string;
                                                events?: Array<{
                                                    event_id?: string;
                                                    event_type?: string;
                                                    event_time?: string;
                                                    payload?: {
                                                        meeting?: {
                                                            id?: string;
                                                            topic?: string;
                                                            meeting_no?: string;
                                                            start_time?: string;
                                                            end_time?: string;
                                                            host_user?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                        };
                                                        activity_event_type?: string;
                                                        participant_joined_items?: Array<{
                                                            participant?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            join_time?: string;
                                                        }>;
                                                        participant_left_items?: Array<{
                                                            participant?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            leave_reason?: number;
                                                            leave_time?: string;
                                                        }>;
                                                        transcript_received_items?: Array<{
                                                            speaker?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            text?: string;
                                                            language?: string;
                                                            start_time_ms?: string;
                                                            end_time_ms?: string;
                                                            sentence_id?: string;
                                                        }>;
                                                        chat_received_items?: Array<{
                                                            operator?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            message_id?: string;
                                                            message_type?: number;
                                                            content?: string;
                                                            send_time?: string;
                                                            count?: number;
                                                            emoji_summary?: string;
                                                        }>;
                                                        magic_share_started_items?: Array<{
                                                            operator?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            share_id?: string;
                                                            share_doc?: {
                                                                url?: string;
                                                                title?: string;
                                                            };
                                                            time?: string;
                                                            start_reason?: string;
                                                        }>;
                                                        magic_share_ended_items?: Array<{
                                                            operator?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            share_id?: string;
                                                            time?: string;
                                                        }>;
                                                        document_context_changed_items?: Array<{
                                                            operator?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            share_id?: string;
                                                            share_doc?: {
                                                                url?: string;
                                                                title?: string;
                                                            };
                                                            time?: string;
                                                            comment_focus?: {
                                                                comment_id?: string;
                                                                focused?: boolean;
                                                            };
                                                            section_location?: {
                                                                title?: string;
                                                                level?: number;
                                                                parent_titles?: Array<string>;
                                                            };
                                                            element_preview?: {
                                                                action?: string;
                                                                element_type?: string;
                                                                element_token?: string;
                                                                block_id?: string;
                                                            };
                                                            position?: {
                                                                block_id?: string;
                                                                block_y_ratio?: number;
                                                                updated_at?: number;
                                                            };
                                                            bitable_context?: {
                                                                table_id: string;
                                                                view_id?: string;
                                                                open_status?:
                                                                    | "open"
                                                                    | "close";
                                                                record_id?: string;
                                                                scroll_x?: number;
                                                                scroll_y?: number;
                                                                scroll_x_ratio?: number;
                                                                change_type?:
                                                                    | "switch_view"
                                                                    | "record_panel"
                                                                    | "scroll";
                                                            };
                                                            sheet_context?: {
                                                                change_type:
                                                                    | "switch_sheet"
                                                                    | "select_cell"
                                                                    | "scroll"
                                                                    | "zoom";
                                                                sheet_id: string;
                                                                row?: number;
                                                                col?: number;
                                                                scroll_x?: number;
                                                                scroll_y?: number;
                                                                zoom?: number;
                                                                target_range?: {
                                                                    start_row: number;
                                                                    start_col: number;
                                                                    end_row?: number;
                                                                    end_col?: number;
                                                                };
                                                            };
                                                        }>;
                                                        countdown_items?: Array<{
                                                            action?: string;
                                                            operator?: {
                                                                id?: string;
                                                                user_type?: number;
                                                                user_role?: number;
                                                                user_name?: string;
                                                            };
                                                            end_time?: string;
                                                            event_time?: string;
                                                            need_play_audio_at_end?: boolean;
                                                            reminders_before_end_in_second?: Array<number>;
                                                            seq_id?: string;
                                                            countdown_set_time?: string;
                                                            remain_minutes?: number;
                                                        }>;
                                                    };
                                                }>;
                                            };
                                        }
                                    )?.data || {};

                                yield rest;

                                hasMore = Boolean(has_more);
                                pageToken = page_token || next_page_token;
                            } catch (e) {
                                yield null;
                                break;
                            }
                        }
                    },
                };

                return Iterable;
            },
            /**
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=events&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=events&project=vc&resource=bot&version=v1 document }
             *
             * 获取会议事件列表
             *
             * 获取会议中的事件列表，包括参会人加入或离开、发言、聊天、共享等事件。调用前请根据鉴权身份完成准备：使用 user_access_token 时，授权用户需已在目标会议中，并通过[获取用户活跃会议列表](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/user_active_meeting)获取 meeting_id；使用 tenant_access_token 时，应用 Bot 需先通过[加入会议](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/join)接口进入目标会议，并使用入会接口返回的 meeting_id。
             */
            events: async (
                payload?: {
                    params: {
                        meeting_id: string;
                        page_token?: string;
                        start_time?: string;
                        end_time?: string;
                        page_size?: number;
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
                                has_more?: boolean;
                                page_token?: string;
                                events?: Array<{
                                    event_id?: string;
                                    event_type?: string;
                                    event_time?: string;
                                    payload?: {
                                        meeting?: {
                                            id?: string;
                                            topic?: string;
                                            meeting_no?: string;
                                            start_time?: string;
                                            end_time?: string;
                                            host_user?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                        };
                                        activity_event_type?: string;
                                        participant_joined_items?: Array<{
                                            participant?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            join_time?: string;
                                        }>;
                                        participant_left_items?: Array<{
                                            participant?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            leave_reason?: number;
                                            leave_time?: string;
                                        }>;
                                        transcript_received_items?: Array<{
                                            speaker?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            text?: string;
                                            language?: string;
                                            start_time_ms?: string;
                                            end_time_ms?: string;
                                            sentence_id?: string;
                                        }>;
                                        chat_received_items?: Array<{
                                            operator?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            message_id?: string;
                                            message_type?: number;
                                            content?: string;
                                            send_time?: string;
                                            count?: number;
                                            emoji_summary?: string;
                                        }>;
                                        magic_share_started_items?: Array<{
                                            operator?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            share_id?: string;
                                            share_doc?: {
                                                url?: string;
                                                title?: string;
                                            };
                                            time?: string;
                                            start_reason?: string;
                                        }>;
                                        magic_share_ended_items?: Array<{
                                            operator?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            share_id?: string;
                                            time?: string;
                                        }>;
                                        document_context_changed_items?: Array<{
                                            operator?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            share_id?: string;
                                            share_doc?: {
                                                url?: string;
                                                title?: string;
                                            };
                                            time?: string;
                                            comment_focus?: {
                                                comment_id?: string;
                                                focused?: boolean;
                                            };
                                            section_location?: {
                                                title?: string;
                                                level?: number;
                                                parent_titles?: Array<string>;
                                            };
                                            element_preview?: {
                                                action?: string;
                                                element_type?: string;
                                                element_token?: string;
                                                block_id?: string;
                                            };
                                            position?: {
                                                block_id?: string;
                                                block_y_ratio?: number;
                                                updated_at?: number;
                                            };
                                            bitable_context?: {
                                                table_id: string;
                                                view_id?: string;
                                                open_status?: "open" | "close";
                                                record_id?: string;
                                                scroll_x?: number;
                                                scroll_y?: number;
                                                scroll_x_ratio?: number;
                                                change_type?:
                                                    | "switch_view"
                                                    | "record_panel"
                                                    | "scroll";
                                            };
                                            sheet_context?: {
                                                change_type:
                                                    | "switch_sheet"
                                                    | "select_cell"
                                                    | "scroll"
                                                    | "zoom";
                                                sheet_id: string;
                                                row?: number;
                                                col?: number;
                                                scroll_x?: number;
                                                scroll_y?: number;
                                                zoom?: number;
                                                target_range?: {
                                                    start_row: number;
                                                    start_col: number;
                                                    end_row?: number;
                                                    end_col?: number;
                                                };
                                            };
                                        }>;
                                        countdown_items?: Array<{
                                            action?: string;
                                            operator?: {
                                                id?: string;
                                                user_type?: number;
                                                user_role?: number;
                                                user_name?: string;
                                            };
                                            end_time?: string;
                                            event_time?: string;
                                            need_play_audio_at_end?: boolean;
                                            reminders_before_end_in_second?: Array<number>;
                                            seq_id?: string;
                                            countdown_set_time?: string;
                                            remain_minutes?: number;
                                        }>;
                                    };
                                }>;
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/bots/events`,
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
             * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=countdown&version=v1 click to debug }
             *
             * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=countdown&project=vc&resource=bot&version=v1 document }
             *
             * 操作会议倒计时
             *
             * 该接口用于会中操作倒计时，支持自定义时长、设置/延长/提前结束倒计时、关闭倒计时窗口。适用于会议控场场景
             */
            countdown: async (
                payload?: {
                    data: {
                        meeting_id: string;
                        action: string;
                        duration?: string;
                        need_play_audio_at_end?: boolean;
                        reminder_before_end?: string;
                    };
                    params?: {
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
                                countdown?: {
                                    end_time?: string;
                                    seq_id?: string;
                                    last_action?: string;
                                    need_play_audio_at_end?: boolean;
                                    operator?: {
                                        id?: string;
                                        user_type?: number;
                                        user_role?: number;
                                        user_name?: string;
                                    };
                                    reminders_before_end_in_seconds?: Array<number>;
                                    countdown_set_time?: string;
                                };
                            };
                        }
                    >({
                        url: fillApiPath(
                            `${this.domain}/open-apis/vc/v1/bots/countdown`,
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
        v1: {
            /**
             * material
             */
            material: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=material&apiName=upload_meta&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload_meta&project=vc&resource=material&version=v1 document }
                 */
                uploadMeta: async (
                    payload?: {
                        data: {
                            materials: Array<{
                                name?: string;
                                file_token: string;
                                file_size: number;
                                device_type: number;
                                material_type: number;
                                material_source: number;
                            }>;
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
                                    results?: Array<{
                                        file_token?: string;
                                        result?: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/materials/upload_meta`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=material&apiName=remove&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=remove&project=vc&resource=material&version=v1 document }
                 */
                remove: async (
                    payload?: {
                        data: { file_tokens: Array<string> };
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
                                    results?: Array<{
                                        file_token?: string;
                                        result?: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/materials/remove`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=material&apiName=pull_meta&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=pull_meta&project=vc&resource=material&version=v1 document }
                 */
                pullMeta: async (
                    payload?: {
                        params?: {
                            device_type?: number;
                            material_type?: number;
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
                                    materials: Array<{
                                        name?: string;
                                        file_token: string;
                                        file_size: number;
                                        device_type: number;
                                        material_type: number;
                                        review_result?: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/materials/pull_meta`,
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
             * meeting.recording
             */
            meetingRecording: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=start&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=start&project=vc&resource=meeting.recording&version=v1 document }
                 *
                 * 开始录制
                 *
                 * 在会议中开始录制。
                 *
                 * 会议正在进行中，且操作者具有相应权限（如果操作者为用户，必须是会中当前主持人）
                 */
                start: async (
                    payload?: {
                        data?: { timezone?: number };
                        path?: { meeting_id?: string };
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
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording/start`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=stop&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=stop&project=vc&resource=meeting.recording&version=v1 document }
                 *
                 * 停止录制
                 *
                 * 在会议中停止录制。
                 *
                 * 会议正在录制中，且操作者具有相应权限（如果操作者为用户，必须是会中当前主持人）
                 */
                stop: async (
                    payload?: {
                        path?: { meeting_id?: string };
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
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording/stop`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=set_permission&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_permission&project=vc&resource=meeting.recording&version=v1 document }
                 *
                 * 授权录制文件
                 *
                 * 将一个会议的录制文件授权给组织、用户或公开到公网。
                 *
                 * 会议结束后并且收到了"录制完成"的事件方可进行授权；会议owner（通过开放平台预约的会议即为预约人）才有权限操作
                 */
                setPermission: async (
                    payload?: {
                        data: {
                            permission_objects: Array<{
                                id?: string;
                                type: number;
                                permission: number;
                            }>;
                            action_type?: number;
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { meeting_id?: string };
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
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording/set_permission`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.recording&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting.recording&version=v1 document }
                 *
                 * 获取录制文件
                 *
                 * 获取一个会议的录制文件。
                 */
                get: async (
                    payload?: {
                        path?: { meeting_id?: string };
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
                                    recording?: {
                                        id?: string;
                                        meeting_id?: string;
                                        url?: string;
                                        duration?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/recording`,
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
             * room_config
             */
            roomConfig: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=del&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=del&project=vc&resource=room_config&version=v1 document }
                 */
                del: async (
                    payload?: {
                        data: {
                            scope: number;
                            country_id?: string;
                            district_id?: string;
                            building_id?: string;
                            floor_name?: string;
                            room_id?: string;
                            config: string;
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
                                `${this.domain}/open-apis/vc/v1/room_configs/del`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=set_checkboard_access_code&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_checkboard_access_code&project=vc&resource=room_config&version=v1 document }
                 *
                 * 创建签到板部署码
                 *
                 * 创建一个范围内的签到板部署码
                 */
                setCheckboardAccessCode: async (
                    payload?: {
                        data: {
                            scope: number;
                            country_id?: string;
                            district_id?: string;
                            building_id?: string;
                            floor_name?: string;
                            room_id?: string;
                            valid_day: number;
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
                                data?: { access_code?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_configs/set_checkboard_access_code`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=set_room_access_code&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_room_access_code&project=vc&resource=room_config&version=v1 document }
                 *
                 * 创建会议室部署码
                 *
                 * 创建一个范围内的会议室部署码
                 */
                setRoomAccessCode: async (
                    payload?: {
                        data: {
                            scope: number;
                            country_id?: string;
                            district_id?: string;
                            building_id?: string;
                            floor_name?: string;
                            room_id?: string;
                            valid_day: number;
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
                                data?: { access_code?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_configs/set_room_access_code`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=query&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=query&project=vc&resource=room_config&version=v1 document }
                 *
                 * 查询会议室配置
                 *
                 * 查询一个范围内的会议室配置。
                 *
                 * 根据查询范围传入对应的参数
                 */
                query: async (
                    payload?: {
                        params: {
                            scope: number;
                            country_id?: string;
                            district_id?: string;
                            building_id?: string;
                            floor_name?: string;
                            room_id?: string;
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
                                    room_background?: string;
                                    display_background?: string;
                                    digital_signage?: {
                                        if_cover_child_scope?: boolean;
                                        enable?: boolean;
                                        mute?: boolean;
                                        start_display?: number;
                                        stop_display?: number;
                                        materials?: Array<{
                                            id?: string;
                                            name?: string;
                                            material_type?: number;
                                            url?: string;
                                            duration?: number;
                                            cover?: string;
                                            md5?: string;
                                            vid?: string;
                                            size?: string;
                                        }>;
                                    };
                                    room_box_digital_signage?: {
                                        if_cover_child_scope?: boolean;
                                        enable?: boolean;
                                        mute?: boolean;
                                        start_display?: number;
                                        stop_display?: number;
                                        materials?: Array<{
                                            id?: string;
                                            name?: string;
                                            material_type?: number;
                                            url?: string;
                                            duration?: number;
                                            cover?: string;
                                            md5?: string;
                                            vid?: string;
                                            size?: string;
                                        }>;
                                    };
                                    room_status?: {
                                        status: boolean;
                                        schedule_status?: boolean;
                                        disable_start_time?: string;
                                        disable_end_time?: string;
                                        disable_reason?: string;
                                        contact_ids?: Array<string>;
                                        disable_notice?: boolean;
                                        resume_notice?: boolean;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_configs/query`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_config&apiName=set&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set&project=vc&resource=room_config&version=v1 document }
                 *
                 * 设置会议室配置
                 *
                 * 设置一个范围内的会议室配置。
                 *
                 * 根据设置范围传入对应的参数
                 */
                set: async (
                    payload?: {
                        data: {
                            scope: number;
                            country_id?: string;
                            district_id?: string;
                            building_id?: string;
                            floor_name?: string;
                            room_id?: string;
                            room_config: {
                                room_background?: string;
                                display_background?: string;
                                digital_signage?: {
                                    if_cover_child_scope?: boolean;
                                    enable?: boolean;
                                    mute?: boolean;
                                    start_display?: number;
                                    stop_display?: number;
                                    materials?: Array<{
                                        id?: string;
                                        name?: string;
                                        material_type?: number;
                                        url?: string;
                                        duration?: number;
                                        cover?: string;
                                        md5?: string;
                                        vid?: string;
                                        size?: string;
                                    }>;
                                };
                                room_box_digital_signage?: {
                                    if_cover_child_scope?: boolean;
                                    enable?: boolean;
                                    mute?: boolean;
                                    start_display?: number;
                                    stop_display?: number;
                                    materials?: Array<{
                                        id?: string;
                                        name?: string;
                                        material_type?: number;
                                        url?: string;
                                        duration?: number;
                                        cover?: string;
                                        md5?: string;
                                        vid?: string;
                                        size?: string;
                                    }>;
                                };
                                room_status?: {
                                    status: boolean;
                                    disable_start_time?: string;
                                    disable_end_time?: string;
                                    disable_reason?: string;
                                    contact_ids?: Array<string>;
                                    disable_notice?: boolean;
                                    resume_notice?: boolean;
                                };
                            };
                        };
                        params?: {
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
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_configs/set`,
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
             * reserve
             */
            reserve: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=delete&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=delete&project=vc&resource=reserve&version=v1 document }
                 *
                 * 删除预约
                 *
                 * 删除一个预约。
                 *
                 * 只能删除归属于自己的预约；删除后数据不可恢复
                 */
                delete: async (
                    payload?: {
                        path?: { reserve_id?: string };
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
                                `${this.domain}/open-apis/vc/v1/reserves/:reserve_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve&version=v1 document }
                 *
                 * 获取预约
                 *
                 * 获取一个预约的详情。
                 *
                 * 只能获取归属于自己的预约
                 */
                get: async (
                    payload?: {
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { reserve_id?: string };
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
                                    reserve?: {
                                        id?: string;
                                        meeting_no?: string;
                                        password?: string;
                                        url?: string;
                                        app_link?: string;
                                        live_link?: string;
                                        end_time?: string;
                                        expire_status?: number;
                                        reserve_user_id?: string;
                                        meeting_settings?: {
                                            topic?: string;
                                            action_permissions?: Array<{
                                                permission: number;
                                                permission_checkers: Array<{
                                                    check_field: number;
                                                    check_mode: number;
                                                    check_list: Array<string>;
                                                }>;
                                            }>;
                                            meeting_initial_type?: number;
                                            meeting_connect?: boolean;
                                            call_setting?: {
                                                callee: {
                                                    id?: string;
                                                    user_type: number;
                                                    pstn_sip_info?: {
                                                        nickname?: string;
                                                        main_address: string;
                                                    };
                                                };
                                            };
                                            auto_record?: boolean;
                                            assign_host_list?: Array<{
                                                user_type?: number;
                                                id?: string;
                                            }>;
                                        };
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserves/:reserve_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=update&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=update&project=vc&resource=reserve&version=v1 document }
                 *
                 * 更新预约
                 *
                 * 更新一个预约。
                 *
                 * 只能更新归属于自己的预约，不需要更新的字段不传（如果传空则会被更新为空）；可用于续期操作，到期时间距离当前时间不超过30天
                 */
                update: async (
                    payload?: {
                        data?: {
                            end_time?: string;
                            meeting_settings?: {
                                topic?: string;
                                action_permissions?: Array<{
                                    permission: number;
                                    permission_checkers: Array<{
                                        check_field: number;
                                        check_mode: number;
                                        check_list: Array<string>;
                                    }>;
                                }>;
                                meeting_initial_type?: number;
                                meeting_connect?: boolean;
                                call_setting?: {
                                    callee: {
                                        id?: string;
                                        user_type: number;
                                        pstn_sip_info?: {
                                            nickname?: string;
                                            main_address: string;
                                        };
                                    };
                                };
                                auto_record?: boolean;
                                assign_host_list?: Array<{
                                    user_type?: number;
                                    id?: string;
                                }>;
                                password?: string;
                            };
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { reserve_id?: string };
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
                                    reserve?: {
                                        id?: string;
                                        meeting_no?: string;
                                        password?: string;
                                        url?: string;
                                        live_link?: string;
                                        end_time?: string;
                                        expire_status?: number;
                                    };
                                    reserve_correction_check_info?: {
                                        invalid_host_id_list?: Array<string>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserves/:reserve_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=apply&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=apply&project=vc&resource=reserve&version=v1 document }
                 *
                 * 预约会议
                 *
                 * 创建一个会议预约。
                 *
                 * 支持预约最近30天内的会议（到期时间距离当前时间不超过30天），预约到期后会议号将被释放，如需继续使用可通过"更新预约"接口进行续期；预约会议时可配置参会人在会中的权限，以达到控制会议的目的。;;以此方式预约的会议「不会」生成日程，「不会」显示在日历中
                 */
                apply: async (
                    payload?: {
                        data: {
                            end_time?: string;
                            owner_id?: string;
                            meeting_settings: {
                                topic?: string;
                                action_permissions?: Array<{
                                    permission: number;
                                    permission_checkers: Array<{
                                        check_field: number;
                                        check_mode: number;
                                        check_list: Array<string>;
                                    }>;
                                }>;
                                meeting_initial_type?: number;
                                meeting_connect?: boolean;
                                call_setting?: {
                                    callee: {
                                        id?: string;
                                        user_type: number;
                                        pstn_sip_info?: {
                                            nickname?: string;
                                            main_address: string;
                                        };
                                    };
                                };
                                auto_record?: boolean;
                                assign_host_list?: Array<{
                                    user_type?: number;
                                    id?: string;
                                }>;
                                password?: string;
                            };
                        };
                        params?: {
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
                                    reserve?: {
                                        id?: string;
                                        meeting_no?: string;
                                        password?: string;
                                        url?: string;
                                        app_link?: string;
                                        live_link?: string;
                                        end_time?: string;
                                    };
                                    reserve_correction_check_info?: {
                                        invalid_host_id_list?: Array<string>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserves/apply`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve&apiName=get_active_meeting&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_active_meeting&project=vc&resource=reserve&version=v1 document }
                 *
                 * 获取活跃会议
                 *
                 * 获取一个预约的当前活跃会议。
                 *
                 * 只能获取归属于自己的预约的活跃会议（一个预约最多有一个正在进行中的会议）
                 */
                getActiveMeeting: async (
                    payload?: {
                        params?: {
                            with_participants?: boolean;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { reserve_id?: string };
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
                                    meeting?: {
                                        id?: string;
                                        topic?: string;
                                        url?: string;
                                        meeting_no?: string;
                                        password?: string;
                                        create_time?: string;
                                        start_time?: string;
                                        end_time?: string;
                                        host_user?: {
                                            id?: string;
                                            user_type?: number;
                                        };
                                        meeting_connect?: boolean;
                                        status?: number;
                                        participant_count?: string;
                                        participant_count_accumulated?: string;
                                        participants?: Array<{
                                            id?: string;
                                            first_join_time?: string;
                                            final_leave_time?: string;
                                            in_meeting_duration?: string;
                                            user_type?: number;
                                            is_host?: boolean;
                                            is_cohost?: boolean;
                                            is_external?: boolean;
                                            status?: number;
                                        }>;
                                        ability?: {
                                            use_video?: boolean;
                                            use_audio?: boolean;
                                            use_share_screen?: boolean;
                                            use_follow_screen?: boolean;
                                            use_recording?: boolean;
                                            use_pstn?: boolean;
                                        };
                                        note_id?: string;
                                        app_link?: string;
                                        calendar_event_id?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserves/:reserve_id/get_active_meeting`,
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
             * my_ai_vc_meeting
             */
            myAiVcMeeting: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=get_common_reply&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_common_reply&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 会议内容问答
                 */
                getCommonReply: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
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
                                    result?: { meeting_content_reply?: string };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/get_common_reply`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=do_operation&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=do_operation&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 会议操作
                 */
                doOperation: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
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
                                    result?: {
                                        meeting_operation_reply?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/do_operation`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=get_todo_task&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_todo_task&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 获取会议待办
                 */
                getTodoTask: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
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
                                    result?: {
                                        meeting_todo_task_or_fail_reason?: string;
                                        meeting_todo_task?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/get_todo_task`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=seed_ai_pull_data&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=seed_ai_pull_data&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * seed ai获取会议信息
                 */
                seedAiPullData: async (
                    payload?: {
                        params?: {
                            meeting_id?: string;
                            lan?: string;
                            data_type?: "1" | "2" | "3" | "4" | "5" | "6";
                            extra?: string;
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
                                data?: { result?: string; fail_msg?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/seed_ai_pull_data`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=doc_based_suggest_question&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=doc_based_suggest_question&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 */
                docBasedSuggestQuestion: async (
                    payload?: {
                        data?: {
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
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
                                    presents?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/doc_based_suggest_question`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=callback&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=callback&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 */
                callback: async (
                    payload?: {
                        data?: { message_id?: string; callback_info?: string };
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
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/callback`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=section_summary&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=section_summary&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 获取会议分段纪要
                 */
                sectionSummary: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            participant_input?: string;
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
                                    result?: {
                                        meeting_recap_or_fail_reason?: string;
                                        meeting_recap?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/section_summary`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=get_recap&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_recap&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 获取会议纪要
                 */
                getRecap: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            participant_input?: string;
                            current_im_message_id?: string;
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
                                    result?: {
                                        meeting_recap_or_fail_reason?: string;
                                        meeting_recap?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/get_recap`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=fetch_step_summary_stream&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_step_summary_stream&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 流式获取两段式会议总结
                 */
                fetchStepSummaryStream: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            participant_input?: string;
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
                                    result?: {
                                        meeting_recap_or_fail_reason?: string;
                                        meeting_recap?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/fetch_step_summary_stream`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=fetch_section_summary_stream&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_section_summary_stream&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 流式获取分段会议总结
                 */
                fetchSectionSummaryStream: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            participant_input?: string;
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
                                    result?: {
                                        meeting_recap_or_fail_reason?: string;
                                        meeting_recap?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/fetch_section_summary_stream`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc_meeting&apiName=fetch_recap_stream&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_recap_stream&project=vc&resource=my_ai_vc_meeting&version=v1 document }
                 *
                 * 流式获取会议纪要
                 */
                fetchRecapStream: async (
                    payload?: {
                        data?: {
                            meeting_id?: string;
                            question?: string;
                            lang?: string;
                            scenario_context_schema_version?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                object?: {
                                    type?:
                                        | "DOC"
                                        | "USER"
                                        | "EMAIL"
                                        | "MESSAGE"
                                        | "MESSAGE_COLLECTION"
                                        | "TASK"
                                        | "SCHEDULE"
                                        | "MEETING";
                                    biz_id?: string;
                                };
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "Meego";
                                extra?: {
                                    vc_meeting_id?: string;
                                    vc_locale?: string;
                                    vc_applink_host?: string;
                                    vc_app_version?: string;
                                    vc_feature_config?: string;
                                    quick_execute_param_rich_tag?: string;
                                };
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            participant_input?: string;
                            current_im_message_id?: string;
                            debug_info_message_id?: string;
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
                                    result?: {
                                        meeting_recap_or_fail_reason?: string;
                                        meeting_recap?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc_meeting/fetch_recap_stream`,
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
             * meeting
             */
            meeting: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=end&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=end&project=vc&resource=meeting&version=v1 document }
                 *
                 * 结束会议
                 *
                 * 结束一个进行中的会议。
                 *
                 * 会议正在进行中，且操作者须具有相应的权限（如果操作者为用户，必须是会中当前主持人）
                 */
                end: async (
                    payload?: {
                        path?: { meeting_id?: string };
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
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/end`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=kickout&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=kickout&project=vc&resource=meeting&version=v1 document }
                 *
                 * 移除参会人
                 *
                 * 将参会人从会议中移除。
                 */
                kickout: async (
                    payload?: {
                        data: {
                            kickout_users: Array<{
                                id?: string;
                                user_type?: number;
                            }>;
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { meeting_id?: string };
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
                                    kickout_results?: Array<{
                                        id?: string;
                                        user_type?: number;
                                        result?: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/kickout`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=set_host&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_host&project=vc&resource=meeting&version=v1 document }
                 *
                 * 设置主持人
                 *
                 * 设置会议的主持人。
                 *
                 * 发起设置主持人的操作者必须具有相应的权限（如果操作者为用户，必须是会中当前主持人）；该操作使用CAS并发安全机制，需传入会中当前主持人，如果操作失败可使用返回的最新数据重试
                 */
                setHost: async (
                    payload?: {
                        data: {
                            host_user: { id?: string; user_type?: number };
                            old_host_user?: { id?: string; user_type?: number };
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { meeting_id?: string };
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
                                    host_user?: {
                                        id?: string;
                                        user_type?: number;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/set_host`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=invite&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=invite&project=vc&resource=meeting&version=v1 document }
                 *
                 * 邀请参会人
                 *
                 * 邀请参会人进入会议。
                 *
                 * 发起邀请的操作者必须具有相应的权限并处于会中状态。发起批量邀请时，操作者还须为会议主持人或联席主持人；会议被锁定时，仅主持人可邀请；参会人数达到上限时，邀请失败。
                 */
                invite: async (
                    payload?: {
                        data: {
                            invitees: Array<{
                                id?: string;
                                user_type?: number;
                            }>;
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { meeting_id?: string };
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
                                    invite_results?: Array<{
                                        id?: string;
                                        user_type?: number;
                                        status?: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/invite`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=change_name&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=change_name&project=vc&resource=meeting&version=v1 document }
                 */
                changeName: async (
                    payload?: {
                        data: {
                            change_name_users: Array<{
                                id?: string;
                                user_type?: number;
                                in_meeting_name?: string;
                            }>;
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { meeting_id: string };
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
                                    results?: Array<{
                                        id?: string;
                                        user_type?: number;
                                        result?: number;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/change_name`,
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
                listByNoWithIterator: async (
                    payload?: {
                        params: {
                            meeting_no: string;
                            start_time: string;
                            end_time: string;
                            page_token?: string;
                            page_size?: number;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/meetings/list_by_no`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    has_more?: boolean;
                                                    page_token?: string;
                                                    meeting_briefs?: Array<{
                                                        id?: string;
                                                        topic?: string;
                                                        url?: string;
                                                        meeting_no?: string;
                                                        password?: string;
                                                        meeting_connect?: boolean;
                                                        note_id?: string;
                                                        app_link?: string;
                                                        calendar_event_id?: string;
                                                    }>;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=list_by_no&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list_by_no&project=vc&resource=meeting&version=v1 document }
                 *
                 * 获取与会议号关联的会议列表
                 *
                 * 获取指定时间范围内与会议号关联的会议简要信息列表。
                 *
                 * 仅支持查询 90 天内的数据。
                 */
                listByNo: async (
                    payload?: {
                        params: {
                            meeting_no: string;
                            start_time: string;
                            end_time: string;
                            page_token?: string;
                            page_size?: number;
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
                                    has_more?: boolean;
                                    page_token?: string;
                                    meeting_briefs?: Array<{
                                        id?: string;
                                        topic?: string;
                                        url?: string;
                                        meeting_no?: string;
                                        password?: string;
                                        meeting_connect?: boolean;
                                        note_id?: string;
                                        app_link?: string;
                                        calendar_event_id?: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/list_by_no`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting&version=v1 document }
                 *
                 * 获取会议详情
                 *
                 * 根据会议 ID 获取指定会议的详细信息，包括会议主题、链接、主持人、参会人员、状态、时间信息及关联纪要 ID。
                 *
                 * 只能获取归属于自己的会议，支持查询最近90天内的会议
                 */
                get: async (
                    payload?: {
                        params?: {
                            with_participants?: boolean;
                            with_meeting_ability?: boolean;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                            query_mode?: number;
                        };
                        path?: { meeting_id?: string };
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
                                    meeting?: {
                                        id?: string;
                                        topic?: string;
                                        url?: string;
                                        meeting_no?: string;
                                        password?: string;
                                        create_time?: string;
                                        start_time?: string;
                                        end_time?: string;
                                        host_user?: {
                                            id?: string;
                                            user_type?: number;
                                        };
                                        meeting_connect?: boolean;
                                        status?: number;
                                        participant_count?: string;
                                        participant_count_accumulated?: string;
                                        participants?: Array<{
                                            id?: string;
                                            first_join_time?: string;
                                            final_leave_time?: string;
                                            in_meeting_duration?: string;
                                            user_type?: number;
                                            is_host?: boolean;
                                            is_cohost?: boolean;
                                            is_external?: boolean;
                                            status?: number;
                                        }>;
                                        ability?: {
                                            use_video?: boolean;
                                            use_audio?: boolean;
                                            use_share_screen?: boolean;
                                            use_follow_screen?: boolean;
                                            use_recording?: boolean;
                                            use_pstn?: boolean;
                                        };
                                        note_id?: string;
                                        app_link?: string;
                                        calendar_event_id?: string;
                                        chat_id?: string;
                                        is_external_to_operator?: boolean;
                                    };
                                    related_artifacts?: {
                                        note_doc_token?: string;
                                        verbatim_doc_token?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id`,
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
                listWithIterator: async (
                    payload?: {
                        params: {
                            room_id?: string;
                            start_time: string;
                            end_time: string;
                            status: number;
                            page_token?: string;
                            page_size?: number;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/meetings`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    has_more?: boolean;
                                                    page_token?: string;
                                                    meetings?: Array<{
                                                        id?: string;
                                                        topic?: string;
                                                        meeting_no?: string;
                                                        password?: string;
                                                        start_time?: string;
                                                        end_time?: string;
                                                        meeting_connect?: boolean;
                                                        status?: number;
                                                        participant_count_accumulated?: string;
                                                        note_id?: string;
                                                    }>;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=meeting&version=v1 document }
                 */
                list: async (
                    payload?: {
                        params: {
                            room_id?: string;
                            start_time: string;
                            end_time: string;
                            status: number;
                            page_token?: string;
                            page_size?: number;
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
                                    has_more?: boolean;
                                    page_token?: string;
                                    meetings?: Array<{
                                        id?: string;
                                        topic?: string;
                                        meeting_no?: string;
                                        password?: string;
                                        start_time?: string;
                                        end_time?: string;
                                        meeting_connect?: boolean;
                                        status?: number;
                                        participant_count_accumulated?: string;
                                        note_id?: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=subscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=subscription&project=vc&resource=meeting&version=v1 document }
                 *
                 * 订阅会议变更事件
                 *
                 * 订阅当前用户身份相关的会议资源变更事件。通过指定事件类型，来订阅会议资源不同的事件变更。
                 */
                subscription: async (
                    payload?: {
                        data?: { event_type?: string };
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
                                `${this.domain}/open-apis/vc/v1/meetings/subscription`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=unsubscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unsubscription&project=vc&resource=meeting&version=v1 document }
                 *
                 * 取消订阅会议变更事件
                 *
                 * 取消订阅当前用户身份相关的会议资源变更事件。通过指定事件类型，来取消订阅会议资源对应的事件变更。
                 */
                unsubscription: async (
                    payload?: {
                        data?: { event_type?: string };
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
                                `${this.domain}/open-apis/vc/v1/meetings/unsubscription`,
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
                searchWithIterator: async (
                    payload?: {
                        data?: {
                            query?: string;
                            meeting_filter?: {
                                organizer_ids?: Array<string>;
                                participant_ids?: Array<string>;
                                open_room_ids?: Array<string>;
                                start_time?: {
                                    start_time?: string;
                                    end_time?: string;
                                };
                            };
                        };
                        params?: { page_token?: string; page_size?: number };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/meetings/search`,
                                    path
                                ),
                                method: "POST",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    total?: number;
                                                    has_more: boolean;
                                                    items?: Array<{
                                                        id?: string;
                                                        display_info?: string;
                                                        meta_data?: {
                                                            app_link?: string;
                                                            avatar?: string;
                                                            description?: string;
                                                        };
                                                    }>;
                                                    page_token?: string;
                                                    notice?: string;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting&apiName=search&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search&project=vc&resource=meeting&version=v1 document }
                 *
                 * 搜索会议记录（测试）
                 *
                 * 根据关键词、时间范围等条件搜索会议记录，返回符合条件的会议列表，包含会议 ID、主题、开始时间及参与者等信息。
                 */
                search: async (
                    payload?: {
                        data?: {
                            query?: string;
                            meeting_filter?: {
                                organizer_ids?: Array<string>;
                                participant_ids?: Array<string>;
                                open_room_ids?: Array<string>;
                                start_time?: {
                                    start_time?: string;
                                    end_time?: string;
                                };
                            };
                        };
                        params?: { page_token?: string; page_size?: number };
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
                                    has_more: boolean;
                                    items?: Array<{
                                        id?: string;
                                        display_info?: string;
                                        meta_data?: {
                                            app_link?: string;
                                            avatar?: string;
                                            description?: string;
                                        };
                                    }>;
                                    page_token?: string;
                                    notice?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/search`,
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
             * my_ai_room
             */
            myAiRoom: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=join_offline_meeting&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join_offline_meeting&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 创建线下会议
                 */
                joinOfflineMeeting: async (
                    payload?: {
                        data: {
                            room_id?: string;
                            schedule_event_id?: string;
                            request_type: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/join_offline_meeting`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=reserve_instant_event&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=reserve_instant_event&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 预定即时日程
                 */
                reserveInstantEvent: async (
                    payload?: {
                        data: {
                            room_id?: string;
                            request_type: number;
                            end_time?: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/reserve_instant_event`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=help_scene_type&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=help_scene_type&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 获取帮助指令
                 */
                helpSceneType: async (
                    payload?: {
                        data: {
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
                            help_request_type: number;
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/help_scene_type`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=join_meeting&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join_meeting&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 加入及创建会议
                 */
                joinMeeting: async (
                    payload?: {
                        data: {
                            room_id?: string;
                            schedule_event_id?: string;
                            request_type: number;
                            join_meeting_type?: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/join_meeting`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=check_in_schedule&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=check_in_schedule&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 签到日程
                 */
                checkInSchedule: async (
                    payload?: {
                        data?: {
                            room_id?: string;
                            schedule_id?: string;
                            request_type?: number;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                extra?: { calendar_info?: string };
                            };
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/check_in_schedule`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=exit&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=exit&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 退出
                 */
                exit: async (
                    payload?: {
                        data: {
                            room_id?: string;
                            request_type: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/exit`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=auto_release_event&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=auto_release_event&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 引导释放
                 */
                autoReleaseEvent: async (
                    payload?: {
                        data: {
                            schedule_event_id?: string;
                            request_type: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/auto_release_event`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=auto_welcome&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=auto_welcome&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 自动欢迎
                 */
                autoWelcome: async (
                    payload?: {
                        data: {
                            schedule_event_id?: string;
                            request_type: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/auto_welcome`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=room_calling&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=room_calling&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 呼叫
                 */
                roomCalling: async (
                    payload?: {
                        data: {
                            targets?: string;
                            request_type: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/room_calling`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=join_meeting_number&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join_meeting_number&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 会议号入会
                 */
                joinMeetingNumber: async (
                    payload?: {
                        data: {
                            meeting_number?: string;
                            request_type: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/join_meeting_number`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_room&apiName=leave_meeting&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=leave_meeting&project=vc&resource=my_ai_room&version=v1 document }
                 *
                 * 离开会议
                 */
                leaveMeeting: async (
                    payload?: {
                        data: {
                            request_type: number;
                            common_param?: {
                                language?: string;
                                utc_offset?: string;
                                room_id?: string;
                                client_version?: string;
                                openapi_history?: {
                                    response_type?: number;
                                    schedule_event_id?: string;
                                    other_msg?: string;
                                    oapi_msg?: string;
                                };
                            };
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
                                    result?: {
                                        room_reply?: string;
                                        openapi_response?: {
                                            response_type?: number;
                                            schedule_event_id?: string;
                                            other_msg?: string;
                                            oapi_msg?: string;
                                        };
                                    };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_room/leave_meeting`,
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
             * my_ai_mm
             */
            myAiMm: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=media_parse&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=media_parse&project=vc&resource=my_ai_mm&version=v1 document }
                 */
                mediaParse: async (
                    payload?: {
                        data?: {
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "MediaView";
                                session_id?: string;
                                upload_objects?: Array<{
                                    biz_id?: string;
                                    type?: string;
                                }>;
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            scenario_context_schema_version?: string;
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
                                    present?: {
                                        type?: string;
                                        card_template_id?: string;
                                        body?: string;
                                        card_variables?: { content?: string };
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_mm/media_parse`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=extension_boarding&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=extension_boarding&project=vc&resource=my_ai_mm&version=v1 document }
                 */
                extensionBoarding: async (
                    payload?: {
                        data?: {
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "MediaView";
                                session_id?: string;
                                upload_objects?: Array<{
                                    biz_id?: string;
                                    type?: string;
                                }>;
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            scenario_context_schema_version?: string;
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
                                    present?: {
                                        type?: string;
                                        card_template_id?: string;
                                        body?: string;
                                        card_variables?: { content?: string };
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_mm/extension_boarding`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=query_suggest_context&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=query_suggest_context&project=vc&resource=my_ai_mm&version=v1 document }
                 */
                querySuggestContext: async (
                    payload?: {
                        params?: {
                            object_token?: string;
                            object_type?: string;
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
                                data?: { title?: string; content?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_mm/query_suggest_context`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=media_bind&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=media_bind&project=vc&resource=my_ai_mm&version=v1 document }
                 */
                mediaBind: async (
                    payload?: {
                        data?: {
                            message_id?: string;
                            status?: {
                                from_status?: string;
                                to_status?: string;
                            };
                            callback_info?: string;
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
                                    present?: {
                                        type?: string;
                                        card_template_id?: string;
                                        body?: string;
                                        card_variables?: { content?: string };
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_mm/media_bind`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_mm&apiName=query&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=query&project=vc&resource=my_ai_mm&version=v1 document }
                 */
                query: async (
                    payload?: {
                        data?: {
                            tool_raw_instruction?: string;
                            scenario_context?: {
                                plugins?: Array<{ key?: string }>;
                                work_mode?: number;
                                scenario?:
                                    | "IM"
                                    | "Doc"
                                    | "Sheet"
                                    | "Base"
                                    | "VC"
                                    | "Calendar"
                                    | "Email"
                                    | "MediaView";
                                session_id?: string;
                                upload_objects?: Array<{
                                    biz_id?: string;
                                    type?: string;
                                }>;
                                system_info?: {
                                    lang?: string;
                                    brand?: string;
                                    locale?: string;
                                    session_id?: string;
                                    app_version?: string;
                                };
                            };
                            scenario_context_schema_version?: string;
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
                                    present?: {
                                        type?: string;
                                        card_template_id?: string;
                                        body?: string;
                                        card_variables?: { content?: string };
                                        callback_info?: string;
                                    };
                                    hint?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_mm/query`,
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
             * my_ai_sip
             */
            myAiSip: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_sip&apiName=create_event_card&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create_event_card&project=vc&resource=my_ai_sip&version=v1 document }
                 *
                 * 生成卡片
                 */
                createEventCard: async (
                    payload?: {
                        data?: {
                            theme?: string;
                            number?: number;
                            size?: string;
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
                                    hint?: string;
                                    result?: string;
                                    present?: {
                                        type: string;
                                        body: string;
                                        operation_type?: string;
                                        interactable?: boolean;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                        card_template_id?: string;
                                        card_variables?: {
                                            text?: string;
                                            image_key?: string;
                                        };
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_sip/create_event_card`,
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
             * alert
             */
            alert: {
                listWithIterator: async (
                    payload?: {
                        params: {
                            start_time: string;
                            end_time: string;
                            query_type?: number;
                            query_value?: string;
                            page_size?: number;
                            page_token?: string;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/alerts`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    has_more?: boolean;
                                                    page_token?: string;
                                                    items?: Array<{
                                                        alert_id?: string;
                                                        resource_scope?: string;
                                                        monitor_target?: number;
                                                        alert_strategy?: string;
                                                        alert_time?: string;
                                                        alert_level?: number;
                                                        contacts?: Array<{
                                                            contact_type?: number;
                                                            contact_name?: string;
                                                        }>;
                                                        notifyMethods?: Array<number>;
                                                        alertRule?: string;
                                                        process_time?: string;
                                                        recover_time?: string;
                                                        process_status?: number;
                                                        alert_rule_id?: string;
                                                        monitor_target_room_id?: string;
                                                        monitor_target_room_mac?: string;
                                                    }>;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=alert&apiName=list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=alert&version=v1 document }
                 *
                 * 获取告警记录
                 *
                 * 获取特定条件下租户的设备告警记录。
                 */
                list: async (
                    payload?: {
                        params: {
                            start_time: string;
                            end_time: string;
                            query_type?: number;
                            query_value?: string;
                            page_size?: number;
                            page_token?: string;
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
                                    has_more?: boolean;
                                    page_token?: string;
                                    items?: Array<{
                                        alert_id?: string;
                                        resource_scope?: string;
                                        monitor_target?: number;
                                        alert_strategy?: string;
                                        alert_time?: string;
                                        alert_level?: number;
                                        contacts?: Array<{
                                            contact_type?: number;
                                            contact_name?: string;
                                        }>;
                                        notifyMethods?: Array<number>;
                                        alertRule?: string;
                                        process_time?: string;
                                        recover_time?: string;
                                        process_status?: number;
                                        alert_rule_id?: string;
                                        monitor_target_room_id?: string;
                                        monitor_target_room_mac?: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/alerts`,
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
             * my_ai_vc
             */
            myAiVc: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=card_callback&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=card_callback&project=vc&resource=my_ai_vc&version=v1 document }
                 */
                cardCallback: async (
                    payload?: {
                        data?: {
                            open_message_id?: string;
                            open_chat_id?: string;
                            operator_tenant_key?: string;
                            token?: string;
                            action?: {
                                value: { body: string; handle: string };
                                tag: string;
                            };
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
                                `${this.domain}/open-apis/vc/v1/my_ai_vc/card_callback`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=start_analysis&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=start_analysis&project=vc&resource=my_ai_vc&version=v1 document }
                 *
                 * 开始会议分析
                 */
                startAnalysis: async (
                    payload?: {
                        data: { tool_raw_instruction: string };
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
                                    result?: { reply: string };
                                    present?: {
                                        type?: string;
                                        body?: string;
                                        interactable?: boolean;
                                        operation_type?: string;
                                        operation_url?: string;
                                        callback_url?: string;
                                        callback_info?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc/start_analysis`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=fetch_meeting_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_meeting_list&project=vc&resource=my_ai_vc&version=v1 document }
                 *
                 * 用于获取已经保存的会议列表
                 */
                fetchMeetingList: async (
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
                                data?: { meeting_list_url?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc/fetch_meeting_list`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=set_meeting_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=set_meeting_list&project=vc&resource=my_ai_vc&version=v1 document }
                 *
                 * 设置需要分析的会议列表
                 */
                setMeetingList: async (
                    payload?: {
                        data: { meeting_list_url: string };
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
                                `${this.domain}/open-apis/vc/v1/my_ai_vc/set_meeting_list`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=meeting_analyze&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=meeting_analyze&project=vc&resource=my_ai_vc&version=v1 document }
                 */
                meetingAnalyze: async (
                    payload?: {
                        data?: {
                            objective_check?: {
                                objective_check_types?: Array<number>;
                                objective_check_params?: Array<{
                                    params?: Array<number>;
                                }>;
                            };
                            subjective_check?: {
                                key_points?: Array<{
                                    name?: string;
                                    description?: string;
                                }>;
                                user_input_prompts?: Array<string>;
                            };
                            meeting_ids?: Array<string>;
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
                                data?: { task_id?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc/meeting_analyze`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=my_ai_vc&apiName=fetch_meeting_analyze&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=fetch_meeting_analyze&project=vc&resource=my_ai_vc&version=v1 document }
                 */
                fetchMeetingAnalyze: async (
                    payload?: {
                        data?: { task_id?: string };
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
                                    meeting_analyze_status?: number;
                                    analyze_outputs?: Array<{
                                        meeting_id?: string;
                                        check_status_code?: number;
                                        objective_check_output?: {
                                            failed_lists?: Array<number>;
                                            status_code?: number;
                                        };
                                        subjective_check_output?: {
                                            keypoints?: Array<string>;
                                            key_point_match_details?: Array<{
                                                key_point_match_details?: Array<{
                                                    start_timestamp?: string;
                                                    matched_text?: string;
                                                }>;
                                            }>;
                                            user_prompt_outputs?: Array<string>;
                                            status_code?: number;
                                        };
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/my_ai_vc/fetch_meeting_analyze`,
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
             * report
             */
            report: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=report&apiName=get_daily&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_daily&project=vc&resource=report&version=v1 document }
                 *
                 * 获取会议报告
                 *
                 * 获取一段时间内组织的每日会议使用报告。
                 *
                 * 支持最近90天内的数据查询
                 */
                getDaily: async (
                    payload?: {
                        params: {
                            start_time: string;
                            end_time: string;
                            unit?: number;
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
                                    meeting_report?: {
                                        total_meeting_count?: string;
                                        total_meeting_duration?: string;
                                        total_participant_count?: string;
                                        daily_report?: Array<{
                                            date?: string;
                                            meeting_count?: string;
                                            meeting_duration?: string;
                                            participant_count?: string;
                                        }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reports/get_daily`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=report&apiName=get_top_user&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get_top_user&project=vc&resource=report&version=v1 document }
                 *
                 * 获取 Top 用户列表
                 *
                 * 获取一段时间内组织内会议使用的 Top 用户列表。
                 *
                 * 支持最近90天内的数据查询；默认返回前10位，最多可查询前100位
                 */
                getTopUser: async (
                    payload?: {
                        params: {
                            start_time: string;
                            end_time: string;
                            limit: number;
                            order_by: number;
                            unit?: number;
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
                                    top_user_report?: Array<{
                                        id?: string;
                                        name?: string;
                                        user_type?: number;
                                        meeting_count?: string;
                                        meeting_duration?: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reports/get_top_user`,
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
             * room
             */
            room: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=search&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search&project=vc&resource=room&version=v1 document }
                 *
                 * 搜索会议室
                 *
                 * 该接口可以用来搜索会议室，支持使用关键词进行搜索，也支持使用自定义会议室 ID 进行查询。该接口只会返回用户有预定权限的会议室列表。
                 */
                search: async (
                    payload?: {
                        data?: {
                            custom_room_ids?: Array<string>;
                            keyword?: string;
                            room_level_id?: string;
                            search_level_name?: boolean;
                            page_size?: number;
                            page_token?: string;
                        };
                        params?: {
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
                                    rooms?: Array<{
                                        room_id?: string;
                                        name?: string;
                                        capacity?: number;
                                        description?: string;
                                        display_id?: string;
                                        custom_room_id?: string;
                                        room_level_id?: string;
                                        path?: Array<string>;
                                        room_status?: {
                                            status: boolean;
                                            schedule_status?: boolean;
                                            disable_start_time?: string;
                                            disable_end_time?: string;
                                            disable_reason?: string;
                                            contact_ids?: Array<string>;
                                            disable_notice?: boolean;
                                            resume_notice?: boolean;
                                        };
                                        device?: Array<{ name: string }>;
                                    }>;
                                    page_token?: string;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/rooms/search`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=mget&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=mget&project=vc&resource=room&version=v1 document }
                 *
                 * 批量查询会议室详情
                 *
                 * 该接口可以使用会议室 ID 批量查询会议室详情。
                 */
                mget: async (
                    payload?: {
                        data: { room_ids: Array<string> };
                        params?: {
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
                                    items?: Array<{
                                        room_id?: string;
                                        name?: string;
                                        capacity?: number;
                                        description?: string;
                                        display_id?: string;
                                        custom_room_id?: string;
                                        room_level_id?: string;
                                        path?: Array<string>;
                                        room_status?: {
                                            status: boolean;
                                            schedule_status?: boolean;
                                            disable_start_time?: string;
                                            disable_end_time?: string;
                                            disable_reason?: string;
                                            contact_ids?: Array<string>;
                                            disable_notice?: boolean;
                                            resume_notice?: boolean;
                                        };
                                        device?: Array<{ name: string }>;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/rooms/mget`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=room&version=v1 document }
                 *
                 * 查询会议室详情
                 *
                 * 该接口可以使用会议室 ID 查询会议室详情。
                 */
                get: async (
                    payload?: {
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { room_id: string };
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
                                    room?: {
                                        room_id?: string;
                                        name?: string;
                                        capacity?: number;
                                        description?: string;
                                        display_id?: string;
                                        custom_room_id?: string;
                                        room_level_id?: string;
                                        path?: Array<string>;
                                        room_status?: {
                                            status: boolean;
                                            schedule_status?: boolean;
                                            disable_start_time?: string;
                                            disable_end_time?: string;
                                            disable_reason?: string;
                                            contact_ids?: Array<string>;
                                            disable_notice?: boolean;
                                            resume_notice?: boolean;
                                        };
                                        device?: Array<{ name: string }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/rooms/:room_id`,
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
                listWithIterator: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            room_level_id?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/rooms`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    rooms?: Array<{
                                                        room_id?: string;
                                                        name?: string;
                                                        capacity?: number;
                                                        description?: string;
                                                        display_id?: string;
                                                        custom_room_id?: string;
                                                        room_level_id?: string;
                                                        path?: Array<string>;
                                                        room_status?: {
                                                            status: boolean;
                                                            schedule_status?: boolean;
                                                            disable_start_time?: string;
                                                            disable_end_time?: string;
                                                            disable_reason?: string;
                                                            contact_ids?: Array<string>;
                                                            disable_notice?: boolean;
                                                            resume_notice?: boolean;
                                                        };
                                                        device?: Array<{
                                                            name: string;
                                                        }>;
                                                    }>;
                                                    page_token?: string;
                                                    has_more?: boolean;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=room&version=v1 document }
                 *
                 * 查询会议室列表
                 *
                 * 该接口可以用来查询某个会议室层级下会议室列表。
                 */
                list: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            room_level_id?: string;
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
                                    rooms?: Array<{
                                        room_id?: string;
                                        name?: string;
                                        capacity?: number;
                                        description?: string;
                                        display_id?: string;
                                        custom_room_id?: string;
                                        room_level_id?: string;
                                        path?: Array<string>;
                                        room_status?: {
                                            status: boolean;
                                            schedule_status?: boolean;
                                            disable_start_time?: string;
                                            disable_end_time?: string;
                                            disable_reason?: string;
                                            contact_ids?: Array<string>;
                                            disable_notice?: boolean;
                                            resume_notice?: boolean;
                                        };
                                        device?: Array<{ name: string }>;
                                    }>;
                                    page_token?: string;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/rooms`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=delete&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=delete&project=vc&resource=room&version=v1 document }
                 *
                 * 删除会议室
                 *
                 * 该接口可以用来删除某个会议室。
                 */
                delete: async (
                    payload?: {
                        path: { room_id: string };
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
                                `${this.domain}/open-apis/vc/v1/rooms/:room_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=create&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=vc&resource=room&version=v1 document }
                 *
                 * 创建会议室
                 *
                 * 该接口用于创建会议室。
                 */
                create: async (
                    payload?: {
                        data: {
                            name: string;
                            capacity: number;
                            description?: string;
                            custom_room_id?: string;
                            room_level_id: string;
                            room_status?: {
                                status: boolean;
                                schedule_status?: boolean;
                                disable_start_time?: string;
                                disable_end_time?: string;
                                disable_reason?: string;
                                contact_ids?: Array<string>;
                                disable_notice?: boolean;
                                resume_notice?: boolean;
                            };
                            device?: Array<{ name: string }>;
                        };
                        params?: {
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
                                    room?: {
                                        room_id?: string;
                                        name?: string;
                                        capacity?: number;
                                        description?: string;
                                        display_id?: string;
                                        custom_room_id?: string;
                                        room_level_id?: string;
                                        path?: Array<string>;
                                        room_status?: {
                                            status: boolean;
                                            schedule_status?: boolean;
                                            disable_start_time?: string;
                                            disable_end_time?: string;
                                            disable_reason?: string;
                                            contact_ids?: Array<string>;
                                            disable_notice?: boolean;
                                            resume_notice?: boolean;
                                        };
                                        device?: Array<{ name: string }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/rooms`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room&apiName=patch&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=room&version=v1 document }
                 *
                 * 更新会议室
                 *
                 * 该接口可以用来更新某个会议室的信息。
                 */
                patch: async (
                    payload?: {
                        data?: {
                            name?: string;
                            capacity?: number;
                            description?: string;
                            custom_room_id?: string;
                            room_level_id?: string;
                            room_status?: {
                                status: boolean;
                                schedule_status?: boolean;
                                disable_start_time?: string;
                                disable_end_time?: string;
                                disable_reason?: string;
                                contact_ids?: Array<string>;
                                disable_notice?: boolean;
                                resume_notice?: boolean;
                            };
                            device?: Array<{ name: string }>;
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { room_id: string };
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
                                `${this.domain}/open-apis/vc/v1/rooms/:room_id`,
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
            },
            /**
             * resource_reservation_list
             */
            resourceReservationList: {
                getWithIterator: async (
                    payload?: {
                        params: {
                            room_level_id: string;
                            need_topic?: boolean;
                            start_time: string;
                            end_time: string;
                            room_ids: Array<string>;
                            is_exclude?: boolean;
                            page_size?: number;
                            page_token?: string;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/resource_reservation_list`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    room_reservation_list?: Array<{
                                                        room_id?: string;
                                                        room_name?: string;
                                                        event_title?: string;
                                                        reserver?: string;
                                                        reserver_user_id?: string;
                                                        department_of_reserver?: string;
                                                        guests_number?: string;
                                                        accepted_number?: string;
                                                        event_start_time?: string;
                                                        event_end_time?: string;
                                                        event_duration?: string;
                                                        reservation_status?: string;
                                                        check_in_device?: string;
                                                        room_check_in_status?: string;
                                                        check_in_time?: string;
                                                        is_release_early?: string;
                                                        releasing_person?: string;
                                                        releasing_time?: string;
                                                    }>;
                                                    page_token?: string;
                                                    has_more?: boolean;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=resource_reservation_list&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=resource_reservation_list&version=v1 document }
                 *
                 * 查询会议室预定数据
                 *
                 * 查询会议室预定数据，具体权限要求请参考「资源介绍」。
                 */
                get: async (
                    payload?: {
                        params: {
                            room_level_id: string;
                            need_topic?: boolean;
                            start_time: string;
                            end_time: string;
                            room_ids: Array<string>;
                            is_exclude?: boolean;
                            page_size?: number;
                            page_token?: string;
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
                                    room_reservation_list?: Array<{
                                        room_id?: string;
                                        room_name?: string;
                                        event_title?: string;
                                        reserver?: string;
                                        reserver_user_id?: string;
                                        department_of_reserver?: string;
                                        guests_number?: string;
                                        accepted_number?: string;
                                        event_start_time?: string;
                                        event_end_time?: string;
                                        event_duration?: string;
                                        reservation_status?: string;
                                        check_in_device?: string;
                                        room_check_in_status?: string;
                                        check_in_time?: string;
                                        is_release_early?: string;
                                        releasing_person?: string;
                                        releasing_time?: string;
                                    }>;
                                    page_token?: string;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/resource_reservation_list`,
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
             * participant_quality_list
             */
            participantQualityList: {
                getWithIterator: async (
                    payload?: {
                        params: {
                            meeting_start_time: string;
                            meeting_end_time: string;
                            meeting_no: string;
                            join_time: string;
                            user_id?: string;
                            room_id?: string;
                            page_size?: number;
                            page_token?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/participant_quality_list`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    participant_quality_list?: Array<{
                                                        network?: {
                                                            time?: string;
                                                            network_delay?: string;
                                                            bitrate_received?: string;
                                                            packet_loss_avg_received?: string;
                                                            packet_loss_max_received?: string;
                                                            bitrate_sent?: string;
                                                            packet_loss_avg_sent?: string;
                                                            packet_loss_max_sent?: string;
                                                        };
                                                        audio?: {
                                                            time?: string;
                                                            mic_input_volume?: string;
                                                            speaker_volume?: string;
                                                            bitrate_received?: string;
                                                            latency_received?: string;
                                                            jitter_received?: string;
                                                            bitrate_sent?: string;
                                                            latency_sent?: string;
                                                            jitter_sent?: string;
                                                        };
                                                        video?: {
                                                            time?: string;
                                                            bitrate_received?: string;
                                                            latency_received?: string;
                                                            jitter_received?: string;
                                                            maximum_resolution_received?: string;
                                                            framerate_received?: string;
                                                            bitrate_sent?: string;
                                                            latency_sent?: string;
                                                            jitter_sent?: string;
                                                            maximum_resolution_sent?: string;
                                                            framerate_sent?: string;
                                                        };
                                                        screen_sharing?: {
                                                            time?: string;
                                                            bitrate_received?: string;
                                                            latency_received?: string;
                                                            jitter_received?: string;
                                                            maximum_resolution_received?: string;
                                                            framerate_received?: string;
                                                            bitrate_sent?: string;
                                                            latency_sent?: string;
                                                            jitter_sent?: string;
                                                            maximum_resolution_sent?: string;
                                                            framerate_sent?: string;
                                                        };
                                                        cpu_usage?: {
                                                            time?: string;
                                                            client_avg_cpu_usage?: string;
                                                            client_max_cpu_usage?: string;
                                                            system_avg_cpu_usage?: string;
                                                            system_max_cpu_usage?: string;
                                                        };
                                                    }>;
                                                    page_token?: string;
                                                    has_more?: boolean;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=participant_quality_list&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=participant_quality_list&version=v1 document }
                 *
                 * 查询参会人会议质量数据
                 *
                 * 查询参会人会议质量数据（仅支持已结束会议），具体权限要求请参考「资源介绍」。
                 */
                get: async (
                    payload?: {
                        params: {
                            meeting_start_time: string;
                            meeting_end_time: string;
                            meeting_no: string;
                            join_time: string;
                            user_id?: string;
                            room_id?: string;
                            page_size?: number;
                            page_token?: string;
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
                                    participant_quality_list?: Array<{
                                        network?: {
                                            time?: string;
                                            network_delay?: string;
                                            bitrate_received?: string;
                                            packet_loss_avg_received?: string;
                                            packet_loss_max_received?: string;
                                            bitrate_sent?: string;
                                            packet_loss_avg_sent?: string;
                                            packet_loss_max_sent?: string;
                                        };
                                        audio?: {
                                            time?: string;
                                            mic_input_volume?: string;
                                            speaker_volume?: string;
                                            bitrate_received?: string;
                                            latency_received?: string;
                                            jitter_received?: string;
                                            bitrate_sent?: string;
                                            latency_sent?: string;
                                            jitter_sent?: string;
                                        };
                                        video?: {
                                            time?: string;
                                            bitrate_received?: string;
                                            latency_received?: string;
                                            jitter_received?: string;
                                            maximum_resolution_received?: string;
                                            framerate_received?: string;
                                            bitrate_sent?: string;
                                            latency_sent?: string;
                                            jitter_sent?: string;
                                            maximum_resolution_sent?: string;
                                            framerate_sent?: string;
                                        };
                                        screen_sharing?: {
                                            time?: string;
                                            bitrate_received?: string;
                                            latency_received?: string;
                                            jitter_received?: string;
                                            maximum_resolution_received?: string;
                                            framerate_received?: string;
                                            bitrate_sent?: string;
                                            latency_sent?: string;
                                            jitter_sent?: string;
                                            maximum_resolution_sent?: string;
                                            framerate_sent?: string;
                                        };
                                        cpu_usage?: {
                                            time?: string;
                                            client_avg_cpu_usage?: string;
                                            client_max_cpu_usage?: string;
                                            system_avg_cpu_usage?: string;
                                            system_max_cpu_usage?: string;
                                        };
                                    }>;
                                    page_token?: string;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/participant_quality_list`,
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
             * room_level
             */
            roomLevel: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=mget&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=mget&project=vc&resource=room_level&version=v1 document }
                 *
                 * 批量查询会议室层级详情
                 *
                 * 该接口可以使用会议室层级 ID 批量查询会议室层级详情。
                 */
                mget: async (
                    payload?: {
                        data: { level_ids: Array<string> };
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
                                        room_level_id?: string;
                                        name?: string;
                                        parent_id?: string;
                                        path?: Array<string>;
                                        has_child?: boolean;
                                        custom_group_id?: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_levels/mget`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=room_level&version=v1 document }
                 *
                 * 查询会议室层级详情
                 *
                 * 该接口可以使用会议室层级 ID 查询会议室层级详情。
                 */
                get: async (
                    payload?: {
                        path: { room_level_id: string };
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
                                    room_level?: {
                                        room_level_id?: string;
                                        name?: string;
                                        parent_id?: string;
                                        path?: Array<string>;
                                        has_child?: boolean;
                                        custom_group_id?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_levels/:room_level_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=search&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search&project=vc&resource=room_level&version=v1 document }
                 *
                 * 搜索会议室层级
                 *
                 * 该接口可以用来搜索会议室层级，支持使用自定义会议室层级 ID 进行查询。
                 */
                search: async (
                    payload?: {
                        params: { custom_level_ids: string };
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
                                data?: { level_ids?: Array<string> };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_levels/search`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=del&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=del&project=vc&resource=room_level&version=v1 document }
                 *
                 * 删除会议室层级
                 *
                 * 该接口可以用来删除某个会议室层级。
                 */
                del: async (
                    payload?: {
                        data: { room_level_id: string; delete_child?: boolean };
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
                                `${this.domain}/open-apis/vc/v1/room_levels/del`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=patch&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=room_level&version=v1 document }
                 *
                 * 更新会议室层级
                 *
                 * 该接口可以用来更新某个会议室层级的信息。
                 */
                patch: async (
                    payload?: {
                        data: {
                            name: string;
                            parent_id: string;
                            custom_group_id?: string;
                        };
                        path: { room_level_id: string };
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
                                `${this.domain}/open-apis/vc/v1/room_levels/:room_level_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=create&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=vc&resource=room_level&version=v1 document }
                 *
                 * 创建会议室层级
                 *
                 * 该接口用于创建会议室层级。
                 */
                create: async (
                    payload?: {
                        data: {
                            name: string;
                            parent_id: string;
                            custom_group_id?: string;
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
                                    room_level?: {
                                        room_level_id?: string;
                                        name?: string;
                                        parent_id?: string;
                                        path?: Array<string>;
                                        has_child?: boolean;
                                        custom_group_id?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_levels`,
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
                listWithIterator: async (
                    payload?: {
                        params?: {
                            room_level_id?: string;
                            page_size?: number;
                            page_token?: string;
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/room_levels`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    items?: Array<{
                                                        room_level_id?: string;
                                                        name?: string;
                                                        parent_id?: string;
                                                        path?: Array<string>;
                                                        has_child?: boolean;
                                                        custom_group_id?: string;
                                                    }>;
                                                    page_token?: string;
                                                    has_more?: boolean;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=room_level&apiName=list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=vc&resource=room_level&version=v1 document }
                 *
                 * 查询会议室层级列表
                 *
                 * 该接口用来查询某个会议室层级下的子层级列表。
                 */
                list: async (
                    payload?: {
                        params?: {
                            room_level_id?: string;
                            page_size?: number;
                            page_token?: string;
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
                                    items?: Array<{
                                        room_level_id?: string;
                                        name?: string;
                                        parent_id?: string;
                                        path?: Array<string>;
                                        has_child?: boolean;
                                        custom_group_id?: string;
                                    }>;
                                    page_token?: string;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/room_levels`,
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
             * scope_config
             */
            scopeConfig: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=scope_config&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=scope_config&version=v1 document }
                 *
                 * 查询会议室配置
                 *
                 * 该接口可以用来查询某个会议层级范围下或者某个会议室的配置。
                 */
                get: async (
                    payload?: {
                        params: {
                            scope_type: number;
                            scope_id: string;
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
                                    current_config?: {
                                        scope_type: number;
                                        scope_id: string;
                                        scope_config?: {
                                            room_background?: string;
                                            display_background?: string;
                                            digital_signage?: {
                                                if_cover_child_scope?: boolean;
                                                enable?: boolean;
                                                mute?: boolean;
                                                start_display?: number;
                                                stop_display?: number;
                                                materials?: Array<{
                                                    id?: string;
                                                    name?: string;
                                                    material_type?: number;
                                                    url?: string;
                                                    duration?: number;
                                                    cover?: string;
                                                    md5?: string;
                                                    vid?: string;
                                                    size?: string;
                                                }>;
                                            };
                                            room_box_digital_signage?: {
                                                if_cover_child_scope?: boolean;
                                                enable?: boolean;
                                                mute?: boolean;
                                                start_display?: number;
                                                stop_display?: number;
                                                materials?: Array<{
                                                    id?: string;
                                                    name?: string;
                                                    material_type?: number;
                                                    url?: string;
                                                    duration?: number;
                                                    cover?: string;
                                                    md5?: string;
                                                    vid?: string;
                                                    size?: string;
                                                }>;
                                            };
                                            room_status?: {
                                                status: boolean;
                                                schedule_status?: boolean;
                                                disable_start_time?: string;
                                                disable_end_time?: string;
                                                disable_reason?: string;
                                                contact_ids?: Array<string>;
                                                disable_notice?: boolean;
                                                resume_notice?: boolean;
                                            };
                                        };
                                    };
                                    origin_configs?: Array<{
                                        scope_type: number;
                                        scope_id: string;
                                        scope_config?: {
                                            room_background?: string;
                                            display_background?: string;
                                            digital_signage?: {
                                                if_cover_child_scope?: boolean;
                                                enable?: boolean;
                                                mute?: boolean;
                                                start_display?: number;
                                                stop_display?: number;
                                                materials?: Array<{
                                                    id?: string;
                                                    name?: string;
                                                    material_type?: number;
                                                    url?: string;
                                                    duration?: number;
                                                    cover?: string;
                                                    md5?: string;
                                                    vid?: string;
                                                    size?: string;
                                                }>;
                                            };
                                            room_box_digital_signage?: {
                                                if_cover_child_scope?: boolean;
                                                enable?: boolean;
                                                mute?: boolean;
                                                start_display?: number;
                                                stop_display?: number;
                                                materials?: Array<{
                                                    id?: string;
                                                    name?: string;
                                                    material_type?: number;
                                                    url?: string;
                                                    duration?: number;
                                                    cover?: string;
                                                    md5?: string;
                                                    vid?: string;
                                                    size?: string;
                                                }>;
                                            };
                                            room_status?: {
                                                status: boolean;
                                                schedule_status?: boolean;
                                                disable_start_time?: string;
                                                disable_end_time?: string;
                                                disable_reason?: string;
                                                contact_ids?: Array<string>;
                                                disable_notice?: boolean;
                                                resume_notice?: boolean;
                                            };
                                        };
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/scope_config`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=scope_config&apiName=create&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=vc&resource=scope_config&version=v1 document }
                 *
                 * 设置会议室配置
                 *
                 * 该接口可以用来设置某个会议层级范围下或者某个会议室的配置。
                 */
                create: async (
                    payload?: {
                        data: {
                            scope_type: number;
                            scope_id: string;
                            scope_config?: {
                                room_background?: string;
                                display_background?: string;
                                digital_signage?: {
                                    if_cover_child_scope?: boolean;
                                    enable?: boolean;
                                    mute?: boolean;
                                    start_display?: number;
                                    stop_display?: number;
                                    materials?: Array<{
                                        id?: string;
                                        name?: string;
                                        material_type?: number;
                                        url?: string;
                                        duration?: number;
                                        cover?: string;
                                        md5?: string;
                                        vid?: string;
                                        size?: string;
                                    }>;
                                };
                                room_box_digital_signage?: {
                                    if_cover_child_scope?: boolean;
                                    enable?: boolean;
                                    mute?: boolean;
                                    start_display?: number;
                                    stop_display?: number;
                                    materials?: Array<{
                                        id?: string;
                                        name?: string;
                                        material_type?: number;
                                        url?: string;
                                        duration?: number;
                                        cover?: string;
                                        md5?: string;
                                        vid?: string;
                                        size?: string;
                                    }>;
                                };
                                room_status?: {
                                    status: boolean;
                                    schedule_status?: boolean;
                                    disable_start_time?: string;
                                    disable_end_time?: string;
                                    disable_reason?: string;
                                    contact_ids?: Array<string>;
                                    disable_notice?: boolean;
                                    resume_notice?: boolean;
                                };
                            };
                        };
                        params?: {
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
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/scope_config`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=scope_config&apiName=access_code&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=access_code&project=vc&resource=scope_config&version=v1 document }
                 *
                 * 创建部署码
                 *
                 * 该接口可以用来创建会议室或者签到板的部署码。
                 */
                accessCode: async (
                    payload?: {
                        data: {
                            scope_type: number;
                            scope_id: string;
                            valid_day: number;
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
                                data?: { access_code: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/scope_config/access_code`,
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
             * reserve_config.form
             */
            reserveConfigForm: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.form&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve_config.form&version=v1 document }
                 *
                 * 查询会议室预定表单
                 *
                 * 查询会议室预定表单。
                 */
                get: async (
                    payload?: {
                        params: {
                            scope_type: number;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { reserve_config_id?: string };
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
                                    reserve_form_config: {
                                        if_cover_child_scope?: boolean;
                                        reserve_form: boolean;
                                        notified_users?: Array<{
                                            user_id: string;
                                            user_name?: string;
                                        }>;
                                        notified_time?: number;
                                        time_unit?: number;
                                        custom_list?: Array<{
                                            custom_type: number;
                                            key: string;
                                            need_fill: boolean;
                                            title: string;
                                            placeholder?: string;
                                            options?: Array<{
                                                text: string;
                                                key: string;
                                                is_other?: boolean;
                                            }>;
                                            conditions?: Array<{
                                                custom_key?: string;
                                                option_keys?: Array<string>;
                                            }>;
                                        }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/form`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.form&apiName=patch&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config.form&version=v1 document }
                 *
                 * 更新会议室预定表单
                 *
                 * 更新会议室预定表单。
                 */
                patch: async (
                    payload?: {
                        data: {
                            scope_type: number;
                            reserve_form_config: {
                                if_cover_child_scope?: boolean;
                                reserve_form: boolean;
                                notified_users?: Array<{
                                    user_id: string;
                                    user_name?: string;
                                }>;
                                notified_time?: number;
                                time_unit?: number;
                                custom_list?: Array<{
                                    custom_type: number;
                                    key: string;
                                    need_fill: boolean;
                                    title: string;
                                    placeholder?: string;
                                    options?: Array<{
                                        text: string;
                                        key: string;
                                        is_other?: boolean;
                                    }>;
                                    conditions?: Array<{
                                        custom_key?: string;
                                        option_keys?: Array<string>;
                                    }>;
                                }>;
                            };
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { reserve_config_id?: string };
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
                                `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/form`,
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
            },
            /**
             * reserve_config.admin
             */
            reserveConfigAdmin: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.admin&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve_config.admin&version=v1 document }
                 *
                 * 查询会议室预定管理员
                 *
                 * 查询会议室预定管理员。
                 */
                get: async (
                    payload?: {
                        params: {
                            scope_type: number;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { reserve_config_id?: string };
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
                                    reserve_admin_config: {
                                        depts?: Array<{
                                            department_id: string;
                                            department_name?: string;
                                        }>;
                                        users?: Array<{
                                            user_id: string;
                                            user_name?: string;
                                        }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/admin`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.admin&apiName=patch&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config.admin&version=v1 document }
                 *
                 * 更新会议室预定管理员
                 *
                 * 更新会议室预定管理员。
                 */
                patch: async (
                    payload?: {
                        data: {
                            scope_type: number;
                            reserve_admin_config: {
                                depts?: Array<{
                                    department_id: string;
                                    department_name?: string;
                                }>;
                                users?: Array<{
                                    user_id: string;
                                    user_name?: string;
                                }>;
                            };
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path?: { reserve_config_id?: string };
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
                                `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/admin`,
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
            },
            /**
             * reserve_config.disable_inform
             */
            reserveConfigDisableInform: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.disable_inform&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=reserve_config.disable_inform&version=v1 document }
                 *
                 * 查询禁用状态变更通知
                 *
                 * 查询禁用状态变更通知
                 */
                get: async (
                    payload?: {
                        params: {
                            scope_type: number;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { reserve_config_id: string };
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
                                    disable_inform?: {
                                        if_cover_child_scope?: boolean;
                                        if_inform: boolean;
                                        informed_users?: Array<{
                                            user_id: string;
                                            user_name?: string;
                                        }>;
                                        informed_depts?: Array<{
                                            department_id: string;
                                            department_name?: string;
                                        }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/disable_inform`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config.disable_inform&apiName=patch&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config.disable_inform&version=v1 document }
                 *
                 * 更新禁用状态变更通知
                 *
                 * 更新禁用状态变更通知
                 */
                patch: async (
                    payload?: {
                        data: {
                            scope_type: number;
                            disable_inform: {
                                if_cover_child_scope?: boolean;
                                if_inform: boolean;
                                informed_users?: Array<{
                                    user_id: string;
                                    user_name?: string;
                                }>;
                                informed_depts?: Array<{
                                    department_id: string;
                                    department_name?: string;
                                }>;
                            };
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { reserve_config_id: string };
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
                                `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id/disable_inform`,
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
            },
            /**
             * reserve_config
             */
            reserveConfig: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config&apiName=patch&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=patch&project=vc&resource=reserve_config&version=v1 document }
                 *
                 * 更新会议室预定限制
                 *
                 * 更新会议室预定限制。
                 */
                patch: async (
                    payload?: {
                        data: {
                            scope_type: string;
                            approval_config?: {
                                approval_switch?: number;
                                approval_condition?: number;
                                meeting_duration?: number;
                                approvers?: Array<{
                                    user_id: string;
                                    user_name?: string;
                                }>;
                            };
                            time_config?: {
                                if_cover_child_scope?: boolean;
                                time_switch: number;
                                days_in_advance?: number;
                                opening_hour?: string;
                                start_time?: string;
                                end_time?: string;
                                max_duration?: number;
                            };
                            reserve_scope_config?: {
                                if_cover_child_scope?: boolean;
                                allow_all_users?: number;
                                allow_users?: Array<{
                                    user_id: string;
                                    user_name?: string;
                                }>;
                                allow_depts?: Array<{
                                    department_id: string;
                                    department_name?: string;
                                }>;
                            };
                        };
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { reserve_config_id: string };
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
                                `${this.domain}/open-apis/vc/v1/reserve_configs/:reserve_config_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=reserve_config&apiName=reserve_scope&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=reserve_scope&project=vc&resource=reserve_config&version=v1 document }
                 *
                 * 查询会议室预定限制
                 *
                 * 查询会议室预定限制。
                 */
                reserveScope: async (
                    payload?: {
                        params: {
                            scope_id: string;
                            scope_type: string;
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
                                    approve_config?: {
                                        approval_switch?: number;
                                        approval_condition?: number;
                                        meeting_duration?: number;
                                        approvers?: Array<{
                                            user_id: string;
                                            user_name?: string;
                                        }>;
                                    };
                                    time_config?: {
                                        if_cover_child_scope?: boolean;
                                        time_switch: number;
                                        days_in_advance?: number;
                                        opening_hour?: string;
                                        start_time?: string;
                                        end_time?: string;
                                        max_duration?: number;
                                    };
                                    reserve_scope_config?: {
                                        if_cover_child_scope?: boolean;
                                        allow_all_users?: number;
                                        allow_users?: Array<{
                                            user_id: string;
                                            user_name?: string;
                                        }>;
                                        allow_depts?: Array<{
                                            department_id: string;
                                            department_name?: string;
                                        }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/reserve_configs/reserve_scope`,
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
             * export
             */
            export: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=export&version=v1 document }
                 *
                 * 查询导出任务结果
                 *
                 * 查看异步导出的进度。
                 */
                get: async (
                    payload?: {
                        path?: { task_id?: string };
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
                                    status: number;
                                    url?: string;
                                    file_token?: string;
                                    fail_msg?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/exports/:task_id`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=download&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=download&project=vc&resource=export&version=v1 document }
                 *
                 * 下载导出文件
                 *
                 * 下载导出文件。
                 */
                download: async (
                    payload?: {
                        params: { file_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/exports/download`,
                                path
                            ),
                            method: "GET",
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=resource_reservation_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=resource_reservation_list&project=vc&resource=export&version=v1 document }
                 *
                 * 导出会议室预定数据
                 *
                 * 导出会议室预定数据，具体权限要求请参考「资源介绍」。
                 */
                resourceReservationList: async (
                    payload?: {
                        data: {
                            room_level_id: string;
                            need_topic?: boolean;
                            start_time: string;
                            end_time: string;
                            room_ids?: Array<string>;
                            is_exclude?: boolean;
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
                                data?: { task_id?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/exports/resource_reservation_list`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=participant_quality_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=participant_quality_list&project=vc&resource=export&version=v1 document }
                 *
                 * 导出参会人会议质量数据
                 *
                 * 导出某场会议某个参会人的音视频&共享质量数据;（仅支持已结束会议），具体权限要求请参考「资源介绍」。
                 */
                participantQualityList: async (
                    payload?: {
                        data: {
                            meeting_start_time: string;
                            meeting_end_time: string;
                            meeting_no: string;
                            join_time: string;
                            user_id?: string;
                            room_id?: string;
                        };
                        params?: {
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
                                data?: { task_id?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/exports/participant_quality_list`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=participant_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=participant_list&project=vc&resource=export&version=v1 document }
                 *
                 * 导出参会人明细
                 *
                 * 导出某个会议的参会人详情列表，具体权限要求请参考「资源介绍」。
                 */
                participantList: async (
                    payload?: {
                        data: {
                            meeting_start_time: string;
                            meeting_end_time: string;
                            meeting_status?: number;
                            meeting_no: string;
                            user_id?: string;
                            room_id?: string;
                        };
                        params?: {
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
                                data?: { task_id?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/exports/participant_list`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=export&apiName=meeting_list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=meeting_list&project=vc&resource=export&version=v1 document }
                 *
                 * 导出会议明细
                 *
                 * 导出会议明细，具体权限要求请参考资源介绍。
                 */
                meetingList: async (
                    payload?: {
                        data: {
                            start_time: string;
                            end_time: string;
                            meeting_status?: number;
                            meeting_no?: string;
                            user_id?: string;
                            room_id?: string;
                            meeting_type?: number;
                        };
                        params?: {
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
                                data?: { task_id?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/exports/meeting_list`,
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
             * meeting_list
             */
            meetingList: {
                getWithIterator: async (
                    payload?: {
                        params: {
                            start_time: string;
                            end_time: string;
                            meeting_status?: number;
                            meeting_no?: string;
                            user_id?: string;
                            room_id?: string;
                            meeting_type?: number;
                            page_size?: number;
                            page_token?: string;
                            include_external_meetings?: boolean;
                            include_webinar?: boolean;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/meeting_list`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    meeting_list?: Array<{
                                                        meeting_id?: string;
                                                        meeting_topic?: string;
                                                        meeting_type?: number;
                                                        organizer?: string;
                                                        department?: string;
                                                        user_id?: string;
                                                        employee_id?: string;
                                                        email?: string;
                                                        mobile?: string;
                                                        meeting_start_time?: string;
                                                        meeting_end_time?: string;
                                                        meeting_duration?: string;
                                                        number_of_participants?: string;
                                                        number_of_devices?: string;
                                                        audio?: boolean;
                                                        video?: boolean;
                                                        sharing?: boolean;
                                                        recording?: boolean;
                                                        telephone?: boolean;
                                                        reserved_rooms?: Array<{
                                                            room_id?: string;
                                                            room_name?: string;
                                                        }>;
                                                        has_related_document?: boolean;
                                                        ai_note?: boolean;
                                                        is_external?: boolean;
                                                        meeting_subtype?: number;
                                                        meeting_instance_id?: string;
                                                        number_of_webinar_viewers?: string;
                                                    }>;
                                                    page_token?: string;
                                                    has_more?: boolean;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting_list&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting_list&version=v1 document }
                 *
                 * 查询会议明细
                 *
                 * 查询会议明细，具体权限要求请参考[资源介绍](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/meeting-room-data/resource-introduction)
                 *
                 * **说明**;;本接口适用于查询 **进行中** 或者 **已结束** 的会议明细。
                 */
                get: async (
                    payload?: {
                        params: {
                            start_time: string;
                            end_time: string;
                            meeting_status?: number;
                            meeting_no?: string;
                            user_id?: string;
                            room_id?: string;
                            meeting_type?: number;
                            page_size?: number;
                            page_token?: string;
                            include_external_meetings?: boolean;
                            include_webinar?: boolean;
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
                                    meeting_list?: Array<{
                                        meeting_id?: string;
                                        meeting_topic?: string;
                                        meeting_type?: number;
                                        organizer?: string;
                                        department?: string;
                                        user_id?: string;
                                        employee_id?: string;
                                        email?: string;
                                        mobile?: string;
                                        meeting_start_time?: string;
                                        meeting_end_time?: string;
                                        meeting_duration?: string;
                                        number_of_participants?: string;
                                        number_of_devices?: string;
                                        audio?: boolean;
                                        video?: boolean;
                                        sharing?: boolean;
                                        recording?: boolean;
                                        telephone?: boolean;
                                        reserved_rooms?: Array<{
                                            room_id?: string;
                                            room_name?: string;
                                        }>;
                                        has_related_document?: boolean;
                                        ai_note?: boolean;
                                        is_external?: boolean;
                                        meeting_subtype?: number;
                                        meeting_instance_id?: string;
                                        number_of_webinar_viewers?: string;
                                    }>;
                                    page_token?: string;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meeting_list`,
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
             * participant_list
             */
            participantList: {
                getWithIterator: async (
                    payload?: {
                        params: {
                            meeting_start_time: string;
                            meeting_end_time: string;
                            meeting_status?: number;
                            meeting_no: string;
                            user_id?: string;
                            room_id?: string;
                            page_size?: number;
                            page_token?: string;
                            webinar_user_role?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/participant_list`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    participants?: Array<{
                                                        participant_name?: string;
                                                        department?: string;
                                                        user_id?: string;
                                                        meeting_room_id?: string;
                                                        employee_id?: string;
                                                        phone?: string;
                                                        email?: string;
                                                        device?: string;
                                                        app_version?: string;
                                                        public_ip?: string;
                                                        internal_ip?: string;
                                                        use_rtc_proxy?: boolean;
                                                        location?: string;
                                                        network_type?: string;
                                                        protocol?: string;
                                                        microphone?: string;
                                                        speaker?: string;
                                                        camera?: string;
                                                        audio?: boolean;
                                                        video?: boolean;
                                                        sharing?: boolean;
                                                        join_time?: string;
                                                        leave_time?: string;
                                                        time_in_meeting?: string;
                                                        leave_reason?: string;
                                                        accept_status?: number;
                                                        is_external?: boolean;
                                                        webinar_user_role?: string;
                                                    }>;
                                                    page_token?: string;
                                                    has_more?: boolean;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=participant_list&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=participant_list&version=v1 document }
                 *
                 * 查询参会人明细
                 *
                 * 查询参会人明细，具体权限要求请参考[资源介绍](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/meeting-room-data/resource-introduction)
                 */
                get: async (
                    payload?: {
                        params: {
                            meeting_start_time: string;
                            meeting_end_time: string;
                            meeting_status?: number;
                            meeting_no: string;
                            user_id?: string;
                            room_id?: string;
                            page_size?: number;
                            page_token?: string;
                            webinar_user_role?: string;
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
                                    participants?: Array<{
                                        participant_name?: string;
                                        department?: string;
                                        user_id?: string;
                                        meeting_room_id?: string;
                                        employee_id?: string;
                                        phone?: string;
                                        email?: string;
                                        device?: string;
                                        app_version?: string;
                                        public_ip?: string;
                                        internal_ip?: string;
                                        use_rtc_proxy?: boolean;
                                        location?: string;
                                        network_type?: string;
                                        protocol?: string;
                                        microphone?: string;
                                        speaker?: string;
                                        camera?: string;
                                        audio?: boolean;
                                        video?: boolean;
                                        sharing?: boolean;
                                        join_time?: string;
                                        leave_time?: string;
                                        time_in_meeting?: string;
                                        leave_reason?: string;
                                        accept_status?: number;
                                        is_external?: boolean;
                                        webinar_user_role?: string;
                                    }>;
                                    page_token?: string;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/participant_list`,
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
             * meeting.pull_subtitle
             */
            meetingPullSubtitle: {
                getWithIterator: async (
                    payload?: {
                        params: {
                            uid: string;
                            page_token?: string;
                            page_size?: string;
                            did: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { meeting_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/pull_subtitle`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    has_more?: boolean;
                                                    page_token?: string;
                                                    meeting_subtitles?: Array<{
                                                        seg_id?: number;
                                                        subtitle?: {
                                                            content?: string;
                                                            language?: string;
                                                            speaker_user_id?: number;
                                                            speaker_device_id?: number;
                                                            ssd_speaker?: {
                                                                user_id?: string;
                                                                speaker_id?: number;
                                                                speaker_id_type?: number;
                                                            };
                                                        };
                                                    }>;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=meeting.pull_subtitle&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=meeting.pull_subtitle&version=v1 document }
                 *
                 * 获取会议或录音字幕
                 *
                 * 支持视频会议、妙记录音场景。可通过会议编号、订阅用户、订阅设备作为查询条件，获取目标字幕内容。
                 */
                get: async (
                    payload?: {
                        params: {
                            uid: string;
                            page_token?: string;
                            page_size?: string;
                            did: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { meeting_id: string };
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
                                    has_more?: boolean;
                                    page_token?: string;
                                    meeting_subtitles?: Array<{
                                        seg_id?: number;
                                        subtitle?: {
                                            content?: string;
                                            language?: string;
                                            speaker_user_id?: number;
                                            speaker_device_id?: number;
                                            ssd_speaker?: {
                                                user_id?: string;
                                                speaker_id?: number;
                                                speaker_id_type?: number;
                                            };
                                        };
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/meetings/:meeting_id/pull_subtitle`,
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
             * note
             */
            note: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=subscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=subscription&project=vc&resource=note&version=v1 document }
                 *
                 * 订阅纪要变更事件
                 *
                 * 订阅当前用户身份相关的纪要资源变更事件。通过指定事件类型，来订阅纪要资源不同的事件变更。
                 */
                subscription: async (
                    payload?: {
                        data?: { event_type?: string };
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
                                `${this.domain}/open-apis/vc/v1/notes/subscription`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=unsubscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unsubscription&project=vc&resource=note&version=v1 document }
                 *
                 * 取消订阅纪要变更事件
                 *
                 * 取消订阅当前用户身份相关的纪要资源变更事件。通过指定事件类型，来取消订阅纪要资源对应的事件变更。
                 */
                unsubscription: async (
                    payload?: {
                        data?: { event_type?: string };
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
                                `${this.domain}/open-apis/vc/v1/notes/unsubscription`,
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
                unifiedNoteTranscriptWithIterator: async (
                    payload?: {
                        params?: {
                            format?: string;
                            cursor_id?: string;
                            page_size?: number;
                            locale?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { note_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/notes/:note_id/unified_note_transcript`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    transcript?: {
                                                        format?: number;
                                                        plain_text?: string;
                                                        markdown?: string;
                                                        structured_transcript_content?: {
                                                            paragraphs?: Array<{
                                                                speaker?: {
                                                                    speaker_id?: string;
                                                                    speaker_type?: number;
                                                                    speaker_name?: string;
                                                                    extra?: {
                                                                        room_name?: string;
                                                                        other_device_user_id?: string;
                                                                        other_device_user_name?: string;
                                                                    };
                                                                };
                                                                speak_ms?: number;
                                                                sentences?: Array<{
                                                                    sentence_id?: string;
                                                                    content: string;
                                                                    start_ms?: number;
                                                                    stop_ms?: number;
                                                                }>;
                                                            }>;
                                                        };
                                                    };
                                                    next_cursor_id?: string;
                                                    page_size?: number;
                                                    has_more?: boolean;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=unified_note_transcript&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unified_note_transcript&project=vc&resource=note&version=v1 document }
                 *
                 * 获取三合一纪要文档的原始转写记录（支持分页）
                 */
                unifiedNoteTranscript: async (
                    payload?: {
                        params?: {
                            format?: string;
                            cursor_id?: string;
                            page_size?: number;
                            locale?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { note_id: string };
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
                                    transcript?: {
                                        format?: number;
                                        plain_text?: string;
                                        markdown?: string;
                                        structured_transcript_content?: {
                                            paragraphs?: Array<{
                                                speaker?: {
                                                    speaker_id?: string;
                                                    speaker_type?: number;
                                                    speaker_name?: string;
                                                    extra?: {
                                                        room_name?: string;
                                                        other_device_user_id?: string;
                                                        other_device_user_name?: string;
                                                    };
                                                };
                                                speak_ms?: number;
                                                sentences?: Array<{
                                                    sentence_id?: string;
                                                    content: string;
                                                    start_ms?: number;
                                                    stop_ms?: number;
                                                }>;
                                            }>;
                                        };
                                    };
                                    next_cursor_id?: string;
                                    page_size?: number;
                                    has_more?: boolean;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/notes/:note_id/unified_note_transcript`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=note&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=vc&resource=note&version=v1 document }
                 *
                 * 获取纪要详情
                 *
                 * 获取一篇纪要的详细数据。
                 *
                 * 只能获取自己可见纪要文档，以及相关联的产物、关联引用信息。
                 */
                get: async (
                    payload?: {
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { note_id: string };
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
                                    note?: {
                                        creator_id: string;
                                        create_time: string;
                                        artifacts: Array<{
                                            artifact_type: number;
                                            create_time: string;
                                            doc_token: string;
                                        }>;
                                        references: Array<{
                                            reference_type: number;
                                            doc_token: string;
                                        }>;
                                        note_source?: {
                                            source_type?: string;
                                            source_entity_id?: string;
                                        };
                                        note_display_type?: number;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/notes/:note_id`,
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
             * recording
             */
            recording: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=recording&apiName=unsubscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unsubscription&project=vc&resource=recording&version=v1 document }
                 *
                 * 取消订阅录音事件
                 */
                unsubscription: async (
                    payload?: {
                        data: { event_type: string };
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
                                `${this.domain}/open-apis/vc/v1/recordings/unsubscription`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=recording&apiName=subscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=subscription&project=vc&resource=recording&version=v1 document }
                 *
                 * 订阅录音事件
                 */
                subscription: async (
                    payload?: {
                        data: { event_type: string };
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
                                `${this.domain}/open-apis/vc/v1/recordings/subscription`,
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
             * bot
             */
            bot: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=realtime_endpoint&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=realtime_endpoint&project=vc&resource=bot&version=v1 document }
                 *
                 * 获取会议机器人实时 WebSocket 连接地址
                 */
                realtimeEndpoint: async (
                    payload?: {
                        params: { meeting_id: string };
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
                                    websocket_url?: string;
                                    expires_time?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/realtime/endpoint`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=leave&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=leave&project=vc&resource=bot&version=v1 document }
                 *
                 * 离开会议
                 *
                 * 机器人可通过会议 ID 主动离开指定的视频会议。调用成功后，将返回该机器人对应的用户信息。
                 *
                 * 会议 ID 来源：请使用[加入会议](https://open.feishu.cn/document/server-docs/vc-v1/bot/join)接口调用成功后返回的长数字 `meeting_id`，而不是 9 位会议号。
                 */
                leave: async (
                    payload?: {
                        data: { meeting_id: string };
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
                                    leave_user?: {
                                        id?: string;
                                        user_type?: number;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/bots/leave`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=message&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=message&project=vc&resource=bot&version=v1 document }
                 *
                 * 发送会中消息
                 *
                 * 向指定的视频会议发送会中消息。
                 *
                 * 调用前提：机器人需已加入目标会议。请先调用[加入会议](https://open.feishu.cn/document/server-docs/vc-v1/bot/join)接口。
                 */
                message: async (
                    payload?: {
                        data: {
                            meeting_id: string;
                            msg_type: string;
                            content: string;
                            uuid?: string;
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
                                data?: { uuid?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/bots/message`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=user_active_meeting&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=user_active_meeting&project=vc&resource=bot&version=v1 document }
                 *
                 * 获取用户活跃会议列表
                 *
                 * 查询指定用户当前正在参与的所有会议，返回该用户处于活跃状态的会议列表，包含会议号、会议 ID 及会议标题等核心信息。;;
                 */
                userActiveMeeting: async (
                    payload?: {
                        params?: {
                            user_id?: string;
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
                                    meetings?: Array<{
                                        meeting_no?: string;
                                        meeting_id?: string;
                                        meeting_title?: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/bots/user_active_meeting`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=join&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=join&project=vc&resource=bot&version=v1 document }
                 *
                 * 加入会议
                 *
                 * 通过会议号将机器人加入指定的视频会议。调用成功后会返回会议 ID，该 ID 可用于后续的[离开会议](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/leave)、[发送会中消息](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/message)等操作。
                 */
                join: async (
                    payload?: {
                        data: {
                            join_type: number;
                            join_identify: { meeting_no?: string };
                            password?: string;
                            call_id?: string;
                            action?: number;
                            enable_lobby?: boolean;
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
                                    meeting?: {
                                        id?: string;
                                        meeting_no?: string;
                                        start_time?: string;
                                        topic?: string;
                                    };
                                    join_user?: {
                                        id?: string;
                                        user_type?: number;
                                    };
                                    join_status?: number;
                                    lobby_meeting?: { meeting_id?: string };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/bots/join`,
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
                eventsWithIterator: async (
                    payload?: {
                        params: {
                            meeting_id: string;
                            page_token?: string;
                            start_time?: string;
                            end_time?: string;
                            page_size?: number;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/vc/v1/bots/events`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    has_more?: boolean;
                                                    page_token?: string;
                                                    events?: Array<{
                                                        event_id?: string;
                                                        event_type?: string;
                                                        event_time?: string;
                                                        payload?: {
                                                            meeting?: {
                                                                id?: string;
                                                                topic?: string;
                                                                meeting_no?: string;
                                                                start_time?: string;
                                                                end_time?: string;
                                                                host_user?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                            };
                                                            activity_event_type?: string;
                                                            participant_joined_items?: Array<{
                                                                participant?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                join_time?: string;
                                                            }>;
                                                            participant_left_items?: Array<{
                                                                participant?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                leave_reason?: number;
                                                                leave_time?: string;
                                                            }>;
                                                            transcript_received_items?: Array<{
                                                                speaker?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                text?: string;
                                                                language?: string;
                                                                start_time_ms?: string;
                                                                end_time_ms?: string;
                                                                sentence_id?: string;
                                                            }>;
                                                            chat_received_items?: Array<{
                                                                operator?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                message_id?: string;
                                                                message_type?: number;
                                                                content?: string;
                                                                send_time?: string;
                                                                count?: number;
                                                                emoji_summary?: string;
                                                            }>;
                                                            magic_share_started_items?: Array<{
                                                                operator?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                share_id?: string;
                                                                share_doc?: {
                                                                    url?: string;
                                                                    title?: string;
                                                                };
                                                                time?: string;
                                                                start_reason?: string;
                                                            }>;
                                                            magic_share_ended_items?: Array<{
                                                                operator?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                share_id?: string;
                                                                time?: string;
                                                            }>;
                                                            document_context_changed_items?: Array<{
                                                                operator?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                share_id?: string;
                                                                share_doc?: {
                                                                    url?: string;
                                                                    title?: string;
                                                                };
                                                                time?: string;
                                                                comment_focus?: {
                                                                    comment_id?: string;
                                                                    focused?: boolean;
                                                                };
                                                                section_location?: {
                                                                    title?: string;
                                                                    level?: number;
                                                                    parent_titles?: Array<string>;
                                                                };
                                                                element_preview?: {
                                                                    action?: string;
                                                                    element_type?: string;
                                                                    element_token?: string;
                                                                    block_id?: string;
                                                                };
                                                                position?: {
                                                                    block_id?: string;
                                                                    block_y_ratio?: number;
                                                                    updated_at?: number;
                                                                };
                                                                bitable_context?: {
                                                                    table_id: string;
                                                                    view_id?: string;
                                                                    open_status?:
                                                                        | "open"
                                                                        | "close";
                                                                    record_id?: string;
                                                                    scroll_x?: number;
                                                                    scroll_y?: number;
                                                                    scroll_x_ratio?: number;
                                                                    change_type?:
                                                                        | "switch_view"
                                                                        | "record_panel"
                                                                        | "scroll";
                                                                };
                                                                sheet_context?: {
                                                                    change_type:
                                                                        | "switch_sheet"
                                                                        | "select_cell"
                                                                        | "scroll"
                                                                        | "zoom";
                                                                    sheet_id: string;
                                                                    row?: number;
                                                                    col?: number;
                                                                    scroll_x?: number;
                                                                    scroll_y?: number;
                                                                    zoom?: number;
                                                                    target_range?: {
                                                                        start_row: number;
                                                                        start_col: number;
                                                                        end_row?: number;
                                                                        end_col?: number;
                                                                    };
                                                                };
                                                            }>;
                                                            countdown_items?: Array<{
                                                                action?: string;
                                                                operator?: {
                                                                    id?: string;
                                                                    user_type?: number;
                                                                    user_role?: number;
                                                                    user_name?: string;
                                                                };
                                                                end_time?: string;
                                                                event_time?: string;
                                                                need_play_audio_at_end?: boolean;
                                                                reminders_before_end_in_second?: Array<number>;
                                                                seq_id?: string;
                                                                countdown_set_time?: string;
                                                                remain_minutes?: number;
                                                            }>;
                                                        };
                                                    }>;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=events&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=events&project=vc&resource=bot&version=v1 document }
                 *
                 * 获取会议事件列表
                 *
                 * 获取会议中的事件列表，包括参会人加入或离开、发言、聊天、共享等事件。调用前请根据鉴权身份完成准备：使用 user_access_token 时，授权用户需已在目标会议中，并通过[获取用户活跃会议列表](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/user_active_meeting)获取 meeting_id；使用 tenant_access_token 时，应用 Bot 需先通过[加入会议](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/reference/vc-v1/bot/join)接口进入目标会议，并使用入会接口返回的 meeting_id。
                 */
                events: async (
                    payload?: {
                        params: {
                            meeting_id: string;
                            page_token?: string;
                            start_time?: string;
                            end_time?: string;
                            page_size?: number;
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
                                    has_more?: boolean;
                                    page_token?: string;
                                    events?: Array<{
                                        event_id?: string;
                                        event_type?: string;
                                        event_time?: string;
                                        payload?: {
                                            meeting?: {
                                                id?: string;
                                                topic?: string;
                                                meeting_no?: string;
                                                start_time?: string;
                                                end_time?: string;
                                                host_user?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                            };
                                            activity_event_type?: string;
                                            participant_joined_items?: Array<{
                                                participant?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                join_time?: string;
                                            }>;
                                            participant_left_items?: Array<{
                                                participant?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                leave_reason?: number;
                                                leave_time?: string;
                                            }>;
                                            transcript_received_items?: Array<{
                                                speaker?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                text?: string;
                                                language?: string;
                                                start_time_ms?: string;
                                                end_time_ms?: string;
                                                sentence_id?: string;
                                            }>;
                                            chat_received_items?: Array<{
                                                operator?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                message_id?: string;
                                                message_type?: number;
                                                content?: string;
                                                send_time?: string;
                                                count?: number;
                                                emoji_summary?: string;
                                            }>;
                                            magic_share_started_items?: Array<{
                                                operator?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                share_id?: string;
                                                share_doc?: {
                                                    url?: string;
                                                    title?: string;
                                                };
                                                time?: string;
                                                start_reason?: string;
                                            }>;
                                            magic_share_ended_items?: Array<{
                                                operator?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                share_id?: string;
                                                time?: string;
                                            }>;
                                            document_context_changed_items?: Array<{
                                                operator?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                share_id?: string;
                                                share_doc?: {
                                                    url?: string;
                                                    title?: string;
                                                };
                                                time?: string;
                                                comment_focus?: {
                                                    comment_id?: string;
                                                    focused?: boolean;
                                                };
                                                section_location?: {
                                                    title?: string;
                                                    level?: number;
                                                    parent_titles?: Array<string>;
                                                };
                                                element_preview?: {
                                                    action?: string;
                                                    element_type?: string;
                                                    element_token?: string;
                                                    block_id?: string;
                                                };
                                                position?: {
                                                    block_id?: string;
                                                    block_y_ratio?: number;
                                                    updated_at?: number;
                                                };
                                                bitable_context?: {
                                                    table_id: string;
                                                    view_id?: string;
                                                    open_status?:
                                                        | "open"
                                                        | "close";
                                                    record_id?: string;
                                                    scroll_x?: number;
                                                    scroll_y?: number;
                                                    scroll_x_ratio?: number;
                                                    change_type?:
                                                        | "switch_view"
                                                        | "record_panel"
                                                        | "scroll";
                                                };
                                                sheet_context?: {
                                                    change_type:
                                                        | "switch_sheet"
                                                        | "select_cell"
                                                        | "scroll"
                                                        | "zoom";
                                                    sheet_id: string;
                                                    row?: number;
                                                    col?: number;
                                                    scroll_x?: number;
                                                    scroll_y?: number;
                                                    zoom?: number;
                                                    target_range?: {
                                                        start_row: number;
                                                        start_col: number;
                                                        end_row?: number;
                                                        end_col?: number;
                                                    };
                                                };
                                            }>;
                                            countdown_items?: Array<{
                                                action?: string;
                                                operator?: {
                                                    id?: string;
                                                    user_type?: number;
                                                    user_role?: number;
                                                    user_name?: string;
                                                };
                                                end_time?: string;
                                                event_time?: string;
                                                need_play_audio_at_end?: boolean;
                                                reminders_before_end_in_second?: Array<number>;
                                                seq_id?: string;
                                                countdown_set_time?: string;
                                                remain_minutes?: number;
                                            }>;
                                        };
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/bots/events`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=vc&resource=bot&apiName=countdown&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=countdown&project=vc&resource=bot&version=v1 document }
                 *
                 * 操作会议倒计时
                 *
                 * 该接口用于会中操作倒计时，支持自定义时长、设置/延长/提前结束倒计时、关闭倒计时窗口。适用于会议控场场景
                 */
                countdown: async (
                    payload?: {
                        data: {
                            meeting_id: string;
                            action: string;
                            duration?: string;
                            need_play_audio_at_end?: boolean;
                            reminder_before_end?: string;
                        };
                        params?: {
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
                                    countdown?: {
                                        end_time?: string;
                                        seq_id?: string;
                                        last_action?: string;
                                        need_play_audio_at_end?: boolean;
                                        operator?: {
                                            id?: string;
                                            user_type?: number;
                                            user_role?: number;
                                            user_name?: string;
                                        };
                                        reminders_before_end_in_seconds?: Array<number>;
                                        countdown_set_time?: string;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/vc/v1/bots/countdown`,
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
        },
    };
}
